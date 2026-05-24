
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const goToRegisterBtn = document.getElementById('go-to-register');
const goToLoginBtn = document.getElementById('go-to-login');


goToRegisterBtn.addEventListener('click', (e) => {
    e.preventDefault(); 
    
   
    loginForm.classList.add('hidden');
    loginForm.classList.remove('active');
    
   
    setTimeout(() => {
       
        registerForm.classList.remove('hidden');
        registerForm.classList.add('active');
    }, 150);
});


goToLoginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
   
    registerForm.classList.add('hidden');
    registerForm.classList.remove('active');
    
    setTimeout(() => {
        
        loginForm.classList.remove('hidden');
        loginForm.classList.add('active');
    }, 150);
});


function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('name-reg').value;
    const email = document.getElementById('email-reg').value;

    console.log(`Enviando dados para o servidor: ${name} - ${email}`);

   
    alert(`Parabéns, ${name}! Sua conta na Cursos+ foi criada com sucesso.`);
    
    
    registerForm.classList.add('hidden');
    registerForm.classList.remove('active');
    
    setTimeout(() => {
        loginForm.classList.remove('hidden');
        loginForm.classList.add('active');
       
        document.getElementById('email-login').value = email;
    }, 200);
}


function handleLogin(event) {
    event.preventDefault();
    alert("Login efetuado! Redirecionando para o painel de cursos...");
   
}