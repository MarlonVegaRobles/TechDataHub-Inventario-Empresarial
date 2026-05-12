const API_URL = getApiUrl();

function getApiUrl() {
  if (window.location.protocol === 'file:') {
    return 'http://localhost:3000/api/inventario';
  }
  return `${window.location.origin}/api/inventario`;
}

// Elementos del DOM
const productForm = document.getElementById('productForm');
const editModal = new bootstrap.Modal(document.getElementById('editModal'));
const deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
const editForm = document.getElementById('editForm');
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');

let editingProductId = null;
let deletingProductId = null;
let products = []; // Lista local de productos

// Event listeners
document.addEventListener('DOMContentLoaded', initializeApp);
productForm.addEventListener('submit', createProduct);
editForm.addEventListener('submit', updateProduct);
confirmDeleteBtn.addEventListener('click', confirmDelete);

// Inicializar aplicación
async function initializeApp() {
  await loadProducts();
}

// Cargar productos
async function loadProducts() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Error al cargar productos');
    
    products = await response.json();
    displayProducts(products);
    updateStatistics(products);
  } catch (error) {
    console.error('Error cargando productos:', error);
    const emptyState = document.getElementById('emptyState');
    if (emptyState) {
      emptyState.style.display = '';
      emptyState.innerHTML = `
        <td colspan="4" class="text-center py-5">
          <i class="fas fa-box-open text-muted" style="font-size: 3rem;"></i>
          <p class="text-muted mt-3 fw-bold">No hay productos disponibles.</p>
          <p class="text-muted mb-0">Agrega uno para comenzar a trabajar.</p>
        </td>
      `;
    }
  }
}

// Mostrar productos en tabla
function displayProducts(products) {
  const productsList = document.getElementById('productsList');
  const emptyState = document.getElementById('emptyState');
  
  if (products.length === 0) {
    emptyState.style.display = '';
    return;
  }
  
  emptyState.style.display = 'none';
  productsList.innerHTML = '';

  products.forEach(product => {
    const row = createProductRow(product);
    productsList.appendChild(row);
  });
}

// Crear fila de producto
function createProductRow(product) {
  const tr = document.createElement('tr');
  tr.setAttribute('data-id', product._id);
  
  const formattedPrice = parseFloat(product.price).toLocaleString('es-ES', {
    style: 'currency',
    currency: 'USD'
  });

  tr.innerHTML = `
    <td>
      <span class="fw-600">${escapeHtml(product.name)}</span>
      <br>
      <small class="text-muted">#${product._id.substring(0, 8)}</small>
    </td>
    <td>
      <span class="badge bg-success">${formattedPrice}</span>
    </td>
    <td>
      <small>${escapeHtml(product.description)}</small>
    </td>
    <td class="text-center">
      <div class="btn-group btn-group-sm" role="group">
        <button class="btn btn-outline-primary" onclick="prepareEdit('${product._id}')" title="Editar">
          <i class="fas fa-edit"></i>
        </button>
        <button class="btn btn-outline-danger" onclick="prepareDelete('${product._id}')" title="Eliminar">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    </td>
  `;

  return tr;
}

// Agregar producto a la tabla
function addProductToTable(product) {
  const productsList = document.getElementById('productsList');
  const emptyState = document.getElementById('emptyState');
  if (emptyState && emptyState.style.display !== 'none') {
    emptyState.style.display = 'none';
  }
  const row = createProductRow(product);
  productsList.appendChild(row);
}

// Actualizar producto en la tabla
function updateProductInTable(product) {
  const row = document.querySelector(`tr[data-id="${product._id}"]`);
  if (row) {
    const newRow = createProductRow(product);
    row.replaceWith(newRow);
  }
}

// Remover producto de la tabla
function removeProductFromTable(id) {
  const row = document.querySelector(`tr[data-id="${id}"]`);
  if (row) {
    row.remove();
    // Si no quedan filas de productos, mostrar emptyState
    const productsList = document.getElementById('productsList');
    if (productsList.children.length === 1 && productsList.querySelector('#emptyState')) {
      document.getElementById('emptyState').style.display = '';
    }
  }
}

// Actualizar estadísticas
function updateStatistics(products) {
  const totalProducts = products.length;
  const totalValue = products.reduce((sum, product) => sum + parseFloat(product.price || 0), 0);
  
  const totalProductsEl = document.getElementById('totalProducts');
  const totalValueEl = document.getElementById('totalValue');
  const productCountBadge = document.querySelector('#productCount .badge');
  
  if (totalProductsEl) totalProductsEl.textContent = totalProducts;
  if (totalValueEl) totalValueEl.textContent = totalValue.toLocaleString('es-ES', {
    style: 'currency',
    currency: 'USD'
  });
  if (productCountBadge) productCountBadge.textContent = totalProducts;
}

// Crear producto
async function createProduct(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const price = parseFloat(document.getElementById('price').value);
  const description = document.getElementById('description').value.trim();

  // Validación
  if (!name || isNaN(price) || price < 0 || !description) {
    showError('Por favor completa todos los campos con datos válidos.');
    return;
  }

  if (name.length < 3) {
    showError('El nombre del producto debe tener al menos 3 caracteres.');
    return;
  }

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, price, description })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error creando producto');
    }

    const newProduct = await response.json();
    products.push(newProduct);
    addProductToTable(newProduct);
    updateStatistics(products);
    productForm.reset();
    showSuccess('Producto registrado exitosamente.');
  } catch (error) {
    console.error('Error:', error);
    showError(error.message || 'No se pudo crear el producto.');
  }
}

// Preparar edición
async function prepareEdit(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) throw new Error('Producto no encontrado');

    const product = await response.json();
    document.getElementById('editName').value = product.name;
    document.getElementById('editPrice').value = product.price;
    document.getElementById('editDescription').value = product.description;
    editingProductId = id;
    editModal.show();
  } catch (error) {
    console.error('Error:', error);
    showError('No se pudo cargar el producto para editar.');
  }
}

// Actualizar producto
async function updateProduct(e) {
  e.preventDefault();

  if (!editingProductId) {
    showError('No se ha seleccionado ningún producto.');
    return;
  }

  const name = document.getElementById('editName').value.trim();
  const price = parseFloat(document.getElementById('editPrice').value);
  const description = document.getElementById('editDescription').value.trim();

  if (!name || isNaN(price) || price < 0 || !description) {
    showError('Por favor completa todos los campos con datos válidos.');
    return;
  }

  try {
    const response = await fetch(`${API_URL}/${editingProductId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, price, description })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error actualizando producto');
    }

    const updatedProduct = await response.json();
    const index = products.findIndex(p => p._id === editingProductId);
    if (index !== -1) {
      products[index] = updatedProduct;
      updateProductInTable(updatedProduct);
      updateStatistics(products);
    }
    editModal.hide();
    editingProductId = null;
    showSuccess('Producto actualizado exitosamente.');
  } catch (error) {
    console.error('Error:', error);
    showError(error.message || 'No se pudo actualizar el producto.');
  }
}

// Preparar eliminación
function prepareDelete(id) {
  deletingProductId = id;
  deleteModal.show();
}

// Confirmar eliminación
async function confirmDelete() {
  if (!deletingProductId) return;

  try {
    const response = await fetch(`${API_URL}/${deletingProductId}`, {
      method: 'DELETE'
    });

    if (!response.ok) throw new Error('Error eliminando producto');

    products = products.filter(p => p._id !== deletingProductId);
    removeProductFromTable(deletingProductId);
    updateStatistics(products);
    deleteModal.hide();
    deletingProductId = null;
    showSuccess('Producto eliminado exitosamente.');
  } catch (error) {
    console.error('Error:', error);
    showError('No se pudo eliminar el producto.');
  }
}

// Funciones de utilidad
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function showError(message) {
  showNotification(message, 'danger');
}

function showSuccess(message) {
  showNotification(message, 'success');
}

function showNotification(message, type) {
  const alertClass = `alert-${type}`;
  const container = document.getElementById('notificationContainer') || createNotificationContainer();

  const alert = document.createElement('div');
  alert.className = `alert ${alertClass} alert-dismissible fade show`;
  alert.role = 'alert';
  alert.innerHTML = `
    <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'} me-2"></i>
    <strong>${type === 'success' ? 'Éxito' : 'Error'}:</strong> ${message}
    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
  `;

  container.appendChild(alert);

  setTimeout(() => {
    alert.classList.remove('show');
    alert.classList.add('fade');
    setTimeout(() => alert.remove(), 300);
  }, 4200);
}

function createNotificationContainer() {
  const container = document.createElement('div');
  container.id = 'notificationContainer';
  container.className = 'notification-container';
  document.body.appendChild(container);
  return container;
}