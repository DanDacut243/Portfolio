const text = "I'm a Full-Stack Web Developer";
let i = 0;
const el = document.getElementById('typewriter');
function typeWriter() {
    if (!el) return;
    if (i < text.length) {
        el.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
}
typeWriter();

const form = document.getElementById('contact-form');
if (form) {
    form.addEventListener('submit', function(e){
        e.preventDefault();
        const status = document.getElementById('contact-status');
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        if (!name || !email || !message) {
            status.textContent = 'Please fill out all fields.';
            return;
        }
        status.textContent = 'Message sent (demo). Thank you!';
        form.reset();
    });
}

