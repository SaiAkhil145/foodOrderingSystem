let menuContainer = document.getElementById('menu');
let foodData = [];

// 1. getMenu function
async function getMenu() {
  try {
    const response = await fetch('https://raw.githubusercontent.com/saksham-accio/f2_contest_3/main/food.json');
    foodData = await response.json();
    showMenu(foodData);
  } catch (error) {
    console.error('Error fetching menu:', error);
  }
}

function showMenu(items) {
  menuContainer.innerHTML = '';

  items.forEach(item => {
    const card = document.createElement('div');
    card.classList.add('food-card');
    card.innerHTML = `
      <img src="${`https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D`}" alt="${item.name}" />
      <div class="food-info">
        <span>${item.name}<br>$${item.price.toFixed(2)}</span>
        <button class="add-btn" title="Add to Order">+</button>
      </div>
    `;
    menuContainer.appendChild(card);

    // Add click event to add-btn
    const addBtn = card.querySelector('.add-btn');
    addBtn.addEventListener('click', () => {
      alert(`Added ${item.name} to order!`);
      // You may add logic here to add item to cart/orders list
    });
  });
}

// 2. TakeOrder function
function TakeOrder() {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Select 3 random burgers
      const burgers = foodData.filter(item => item.name.toLowerCase().includes('burger'));
      const orderItems = [];
      while (orderItems.length < 3) {
        const randIndex = Math.floor(Math.random() * burgers.length);
        orderItems.push(burgers[randIndex]);
      }
      resolve({ order: orderItems });
    }, 2500);
  });
}

// 3. orderPrep function
function orderPrep() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ order_status: true, paid: false });
    }, 1500);
  });
}

// 4. payOrder function
function payOrder() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ order_status: true, paid: true });
    }, 1000);
  });
}

// 5. thankyouFnc function
function thankyouFnc() {
  alert('Thank you for eating with us today!');
}

// Promise chaining function
async function processOrderFlow() {
  try {
    await getMenu();
    const order = await TakeOrder();
    console.log('Order placed:', order);
    const prepStatus = await orderPrep();
    console.log('Order prepared:', prepStatus);
    const paymentStatus = await payOrder();
    console.log('Order payment:', paymentStatus);
    if (paymentStatus.paid) {
      thankyouFnc();
    }
  } catch (error) {
    console.error('Error processing order:', error);
  }
}

// On load
window.onload = () => {
  getMenu();
  // Uncomment below to test complete flow
  // processOrderFlow();
};
