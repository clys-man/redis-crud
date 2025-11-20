const API_URL = 'http://localhost:3000/api';

let editingKey = null;

function showNotification(message, type = 'success') {
  const notification = document.getElementById('notification');
  notification.textContent = message;
  notification.className = `notification show ${type}`;
  setTimeout(() => {
    notification.classList.remove('show');
  }, 3000);
}

async function loadItems() {
  const tableBody = document.getElementById('tableBody');
  
  try {
    const response = await fetch(`${API_URL}/list`);
    const data = await response.json();
    
    if (data.success) {
      if (data.items.length === 0) {
        tableBody.innerHTML = '<tr class="empty-state"><td colspan="3">Nenhum item encontrado</td></tr>';
      } else {
        tableBody.innerHTML = data.items.map(item => `
          <tr>
            <td>${item.key}</td>
            <td>${item.value}</td>
            <td>
              <div class="action-buttons">
                <button class="edit-btn" onclick="editItem('${item.key}', '${item.value}')">Editar</button>
                <button class="delete-btn" onclick="deleteItem('${item.key}')">Deletar</button>
              </div>
            </td>
          </tr>
        `).join('');
      }
    }
  } catch (error) {
    tableBody.innerHTML = '<tr class="empty-state"><td colspan="3">Erro ao carregar dados</td></tr>';
  }
}

function editItem(key, value) {
  editingKey = key;
  document.getElementById('key').value = key;
  document.getElementById('key').disabled = true;
  document.getElementById('value').value = value;
  document.getElementById('submitBtn').textContent = 'Atualizar';
  document.getElementById('cancelBtn').style.display = 'block';
}

function cancelEdit() {
  editingKey = null;
  document.getElementById('key').disabled = false;
  document.getElementById('key').value = '';
  document.getElementById('value').value = '';
  document.getElementById('submitBtn').textContent = 'Criar';
  document.getElementById('cancelBtn').style.display = 'none';
}

async function deleteItem(key) {
  if (!confirm(`Deseja realmente deletar a chave "${key}"?`)) {
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/delete/${key}`, {
      method: 'DELETE'
    });
    const data = await response.json();
    
    if (data.success) {
      showNotification('Item deletado com sucesso');
      loadItems();
    } else {
      showNotification(data.message || 'Erro ao deletar item', 'error');
    }
  } catch (error) {
    showNotification('Erro de conexão', 'error');
  }
}

document.getElementById('itemForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const key = document.getElementById('key').value;
  const value = document.getElementById('value').value;
  
  try {
    if (editingKey) {
      const response = await fetch(`${API_URL}/update`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value })
      });
      const data = await response.json();
      
      if (data.success) {
        showNotification('Item atualizado com sucesso');
        cancelEdit();
        loadItems();
      } else {
        showNotification(data.message || 'Erro ao atualizar item', 'error');
      }
    } else {
      const response = await fetch(`${API_URL}/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value })
      });
      const data = await response.json();
      
      if (data.success) {
        showNotification('Item criado com sucesso');
        document.getElementById('itemForm').reset();
        loadItems();
      } else {
        showNotification(data.error || 'Erro ao criar item', 'error');
      }
    }
  } catch (error) {
    showNotification('Erro de conexão', 'error');
  }
});

document.getElementById('cancelBtn').addEventListener('click', cancelEdit);

loadItems();
