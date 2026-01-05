const SUPABASE_URL = 'https://easfhaemegaqkslhaglq.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVhc2ZoYWVtZWdhcWtzbGhhZ2xxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc2MzcxNTcsImV4cCI6MjA4MzIxMzE1N30.U_itOZBE7A1lE3QzKmWl9XKJ9UOZxlSePsqBuxVIIls';

const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const launchDate = new Date("February 24, 2026 00:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = launchDate - now;

    const d = Math.floor(distance / (1000 * 60 * 60 * 24));
    const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = d >= 0 ? d : 0;
    document.getElementById("hours").innerText = h < 10 ? "0" + (h >= 0 ? h : 0) : h;
    document.getElementById("minutes").innerText = m < 10 ? "0" + (m >= 0 ? m : 0) : m;
    document.getElementById("seconds").innerText = s < 10 ? "0" + (s >= 0 ? s : 0) : s;

    if (distance < 0) {
        clearInterval(timerInterval);
        document.querySelector(".countdown-container").innerHTML = "<h2>Launched!</h2>";
    }
}

const timerInterval = setInterval(updateCountdown, 1000);
updateCountdown();

const dialog = document.getElementById('success-dialog');
const overlay = document.getElementById('overlay');
const submitBtn = document.getElementById('submit-btn');

document.getElementById('notify-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    const userInput = document.getElementById('user-contact').value.trim();
    const msg = document.getElementById('form-msg');
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,12}$/;

    if (emailRegex.test(userInput) || phoneRegex.test(userInput)) {
        submitBtn.disabled = true;
        submitBtn.innerText = "جاري الحفظ...";

        const { error } = await _supabase.from('wating_list').insert([{ contact: userInput }]);

        if (error) {
            msg.style.color = "#ff4d4d";
            msg.innerText = "حدث خطأ أثناء الحفظ، حاول مرة أخرى.";
            submitBtn.disabled = false;
            submitBtn.innerText = "أعلمني عند الانطلاق";
        } else {
            dialog.classList.add('active');
            overlay.classList.add('active');
            msg.innerText = "";
            this.reset();
            submitBtn.disabled = false;
            submitBtn.innerText = "أعلمني عند الانطلاق";
        }
    } else {
        msg.style.color = "#ff4d4d";
        msg.innerText = "يرجى إدخال بريد إلكتروني أو رقم هاتف صحيح.";
    }
});

document.getElementById('close-dialog').addEventListener('click', () => {
    dialog.classList.remove('active');
    overlay.classList.remove('active');
});