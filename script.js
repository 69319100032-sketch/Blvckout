document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar Shadow on Scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link, .nav-cta');

    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // ปิดเมนูมือถืออัตโนมัติเมื่อคลิกลิงก์
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // 3. ระบบเลือกไซส์สินค้า (Size Selector)
    const sizeSelectors = document.querySelectorAll('.size-selector');
    sizeSelectors.forEach(selector => {
        const buttons = selector.querySelectorAll('.size-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    });

    // 4. ระบบกดสั่งซื้อและแสดง Modal สรุปรายการ
    const orderButtons = document.querySelectorAll('.order-btn');
    const orderModal = document.getElementById('orderModal');
    const closeModal = document.getElementById('closeModal');
    const modalSummary = document.getElementById('modalSummary');
    const copyOrderBtn = document.getElementById('copyOrderBtn');

    let currentOrderText = '';

    orderButtons.forEach(button => {
        button.addEventListener('click', () => {
            const productCard = button.closest('.product-card');
            const activeSizeBtn = productCard.querySelector('.size-btn.active');
            const selectedSize = activeSizeBtn ? activeSizeBtn.dataset.size : 'M';
            const productName = button.dataset.name;
            const productPrice = button.dataset.price;

            currentOrderText = `สนใจสั่งซื้อสินค้า BLACKOUT\nรุ่น: ${productName}\nไซส์: ${selectedSize}\nราคา: ${productPrice} บาท`;

            modalSummary.innerHTML = `
                <strong>รุ่นสินค้า:</strong> ${productName}<br>
                <strong>ไซส์ที่เลือก:</strong> ${selectedSize}<br>
                <strong>ราคา:</strong> ${productPrice} บาท
            `;

            copyOrderBtn.textContent = 'คัดลอกรายละเอียด';
            orderModal.classList.add('open');
        });
    });

    // ปิด Modal
    closeModal.addEventListener('click', () => {
        orderModal.classList.remove('open');
    });

    orderModal.addEventListener('click', (e) => {
        if (e.target === orderModal) {
            orderModal.classList.remove('open');
        }
    });

    // ปุ่มคัดลอกข้อความสั่งซื้อ
    copyOrderBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(currentOrderText);
            copyOrderBtn.textContent = 'คัดลอกสำเร็จ!';
        } catch (err) {
            copyOrderBtn.textContent = 'คัดลอกไม่สำเร็จ';
        }
    });
});