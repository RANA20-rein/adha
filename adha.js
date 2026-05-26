const rainContainer = document.getElementById('rainContainer');

// مصفوفة الأشكال اللي رح تنزل
const items = ['🐑', '🐏', '✨', '⭐', '☁️'];

// ١. دالة لخلق عنصر هابط تلقائي بالخلفية
function createFallingItem() {
    const item = document.createElement('div');
    item.classList.add('falling-sheep');
    
    // اختيار شكل عشوائي
    item.innerText = items[Math.floor(Math.random() * items.length)];
    
    // إحداثيات وسرعة عشوائية
    item.style.left = Math.random() * 100 + 'vw';
    const fallDuration = Math.random() * 3 + 4; // بين 4 لـ 7 ثواني
    item.style.animationDuration = fallDuration + 's';
    
    // حجم عشوائي ليصير في عمق للمشهد
    item.style.fontSize = Math.random() * 15 + 15 + 'px'; 
    item.style.opacity = Math.random() * 0.7 + 0.3;

    rainContainer.appendChild(item);

    // حذف العنصر بعد ما يخلص حركته
    setTimeout(() => {
        item.remove();
    }, fallDuration * 1000);
}

// تشغيل المطر التلقائي كل 400 ملي ثانية
setInterval(createFallingItem, 400);

// ٢. تأثير الانفجار وتغيير الإسم عند الضغط على الزر
function burstSheep() {
    const nameInput = document.getElementById('userName').value.trim();
    const greetingText = document.getElementById('personalGreeting');
    const audio = document.getElementById('eidAudio');

    // إذا الشخص كتب إسمه، منغير النص، وإذا ما كتب منطلع عبارة عامة
    if(nameInput !== "") {
        greetingText.innerText = `عساكم من عواده يا ${nameInput}! 💖`;
    } else {
        greetingText.innerText = "أيامكم سعيدة وكل عام وأنتم بخير! ✨";
    }

    // تشغيل الصوت الاحتفالي
    audio.currentTime = 0;
    audio.play().catch(e => console.log("Audio play blocked by browser"));

    // كود انفجار الخواريف والنجوم
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const item = document.createElement('div');
            item.classList.add('falling-sheep');
            item.innerText = items[Math.floor(Math.random() * items.length)];
            
            item.style.left = Math.random() * 100 + 'vw';
            const fastDuration = Math.random() * 1.5 + 1.5; 
            item.style.animationDuration = fastDuration + 's';
            item.style.fontSize = Math.random() * 20 + 20 + 'px';
            item.style.zIndex = "5";

            rainContainer.appendChild(item);

            setTimeout(() => { item.remove(); }, fastDuration * 1000);
        }, i * 50); 
    }
}