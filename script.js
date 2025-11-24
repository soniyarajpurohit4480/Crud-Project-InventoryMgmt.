let items = [];
let editing = null;

function $(id){ return document.querySelector(id); }

function render(){
  const tbody = $('#table tbody');
  tbody.innerHTML = items.map(item => `
    <tr>
      <td>${item.sku}</td>
      <td>${item.name}</td>
      <td>${item.category}</td>
      <td>${item.price}</td>
      <td>${item.qty}</td>
      <td>
        <button onclick="editItem('${item.sku}')">Edit</button>
        <button onclick="deleteItem('${item.sku}')">Delete</button>
      </td>
    </tr>
  `).join('');
}

// Add or Edit Save
$('#itemForm').addEventListener('submit', e =>{
  e.preventDefault();

  const sku = $('#sku').value;
  const name = $('#name').value;
  const category = $('#category').value;
  const price = $('#price').value;
  const qty = $('#qty').value;

  const obj = { sku, name, category, price, qty };

  if(editing){
    const index = items.findIndex(i => i.sku === editing);
    items[index] = obj;
    editing = null;
  } else {
    items.push(obj);
  }

  closeModal();
  render();
});

// Edit
function editItem(sku){
  const item = items.find(i => i.sku === sku);
  editing = sku;

  $('#sku').value = item.sku;
  $('#name').value = item.name;
  $('#category').value = item.category;
  $('#price').value = item.price;
  $('#qty').value = item.qty;

  openModal();
}

// Delete
function deleteItem(sku){
  items = items.filter(i => i.sku !== sku);
  render();
}

// Open Modal
$('#btnAdd').addEventListener('click', openModal);
function openModal(){ $('#modal').classList.remove('hidden'); }

// Close Modal
$('#cancelBtn').addEventListener('click', closeModal);
function closeModal(){ $('#modal').classList.add('hidden'); }
