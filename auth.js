async function registerUser() {
  const email = document.getElementById('auth-email').value.trim();
  const password = document.getElementById('auth-password').value;

  if (!email || password.length < 6) {
    return alert('Ingresá un correo y una contraseña de al menos 6 caracteres.');
  }

  const { data, error } = await sb.auth.signUp({
    email,
    password
  });

  if (error) return alert(error.message);

  alert('¡Cuenta creada! Revisá tu correo para confirmar el registro.');
}

async function loginUser() {
  const email = document.getElementById('auth-email').value.trim();
  const password = document.getElementById('auth-password').value;

  const { data, error } = await sb.auth.signInWithPassword({
    email,
    password
  });

  if (error) return alert(error.message);

  document.getElementById('auth-screen').style.display = 'none';
  document.getElementById('app').style.display = 'block';

  toast('¡Bienvenido a PuntoJuntada!');
}
async function checkSession() {
  const { data: { session } } = await sb.auth.getSession();

  if (session) {
    document.getElementById('auth-screen').style.display = 'none';
    document.getElementById('app').style.display = 'block';
  } else {
    document.getElementById('auth-screen').style.display = 'block';
    document.getElementById('app').style.display = 'none';
  }
}

document.addEventListener('DOMContentLoaded', checkSession);