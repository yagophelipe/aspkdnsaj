/* Menu Toggle Mobile */
const menuToggle = document.querySelector('.menu-toggle');
const navUl = document.querySelector('nav ul');

if(menuToggle){
    menuToggle.addEventListener('click', () => {
        navUl.style.display = navUl.style.display === 'flex' ? 'none' : 'flex';
        if(navUl.style.display === 'flex') {
            navUl.style.flexDirection = 'column';
            navUl.style.position = 'absolute';
            navUl.style.top = '70px';
            navUl.style.right = '0';
            navUl.style.background = 'white';
            navUl.style.width = '100%';
            navUl.style.padding = '20px';
            navUl.style.boxShadow = '0 4px 5px rgba(0,0,0,0.1)';
            navUl.style.zIndex = '999';
        }
    });
}

// Variáveis do Carrinho
let cart = [];

function addToCart(name, price) {
    cart.push({ name: name, price: price });
    updateSidebar();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateSidebar();
}

function updateSidebar() {
    const listContainer = document.getElementById('cart-items-list');
    const subtotalElement = document.getElementById('cart-subtotal');
    
    listContainer.innerHTML = ''; 
    let subtotal = 0;

    if (cart.length === 0) {
        listContainer.innerHTML = '<p class="empty-msg">Adicione itens do cardápio.</p>';
    } else {
        cart.forEach((item, index) => {
            subtotal += item.price;
            
            const div = document.createElement('div');
            div.classList.add('sidebar-item');
            div.innerHTML = `
                <div>
                    <span style="font-weight:600">${item.name}</span><br>
                    <small>R$ ${item.price.toFixed(2)}</small>
                </div>
                <button class="remove-sm-btn" onclick="removeFromCart(${index})">X</button>
            `;
            listContainer.appendChild(div);
        });
    }

    subtotalElement.innerText = 'R$ ' + subtotal.toFixed(2);
}

// --- Funções do Novo Fluxo ---

function openCheckoutModal() {
    if (cart.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }
    const modal = document.getElementById('checkout-modal');
    modal.style.display = 'flex';
    document.body.classList.add('no-scroll');
}

function closeCheckoutModal() {
    const modal = document.getElementById('checkout-modal');
    modal.style.display = 'none';
    document.body.classList.remove('no-scroll');
}

function sendToWhatsapp(event) {
    event.preventDefault();

    // Captura dados do formulário final
    const name = document.getElementById('checkout-name').value;
    const address = document.getElementById('checkout-address').value;
    const payment = document.getElementById('checkout-payment').value;
    const obs = document.getElementById('checkout-obs').value; // Captura a observação
    const couponInput = document.getElementById('checkout-coupon').value.toUpperCase().trim();

    // Calcula Totais
    let subtotal = 0;
    cart.forEach(item => subtotal += item.price);
    
    let discount = 0;
    let couponText = "";
    
    // Validação Simples de Cupom
    if(couponInput === 'DOCE10') {
        discount = subtotal * 0.10;
        couponText = " (Cupom DOCE10 aplicado)";
    }

    const finalTotal = subtotal - discount;

    // Monta a mensagem
    let message = `*NOVO PEDIDO - FS BROWNIE*\n`;
    message += `------------------------------\n`;
    message += `👤 *Cliente:* ${name}\n`;
    message += `📍 *Endereço:* ${address || 'A retirar'}\n`;
    message += `💳 *Pagamento:* ${payment}\n`;
    
    if(obs) {
        message += `📝 *Observações:* ${obs}\n`;
    }

    message += `------------------------------\n\n`;
    message += `*ITENS DO PEDIDO:*\n`;

    cart.forEach(item => {
        message += `▪️ ${item.name} (R$ ${item.price.toFixed(2)})\n`;
    });

    message += `\n------------------------------\n`;
    message += `💰 Subtotal: R$ ${subtotal.toFixed(2)}\n`;
    
    if (discount > 0) {
        message += `🏷️ Desconto: - R$ ${discount.toFixed(2)}${couponText}\n`;
    }
    
    message += `✅ *TOTAL FINAL: R$ ${finalTotal.toFixed(2)}*`;

    // Envia
    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = "5584999111144"; 
    
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
    
    closeCheckoutModal();
}