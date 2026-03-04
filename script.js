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

(function() {
    emailjs.init("ZFhCYJXQ4SrHBKOmB");
})();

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

 
        emailjs.send(
            'service_rci3umk',
            'template_8bcolm8',
            {
                to_email: 'dan.dacut@urios.edu.ph',
                from_name: name,
                from_email: email,
                message: message
            }
        ).then(function(response) {
            status.textContent = 'Message sent successfully! Thank you for contacting me.';
            status.style.color = '#065f46';
            form.reset();
        }, function(error) {
            status.textContent = 'Failed to send message. Please try again.';
            status.style.color = '#dc2626';
            console.error('EmailJS error:', error);
        });
    });
}


