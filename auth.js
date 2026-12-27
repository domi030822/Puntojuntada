async function registerUser() {
  const email = document.getElementById('auth-email').value.trim();
  const password = document.getElementById('auth-password').value;

  if (!email || password.length < 6) {
    return alert('Ingresá un correo y una contraseña de al menos 6 caracteres.');
  }

  const { error } = await sb.auth.signUp({ email, password });

  if (error) return alert(error.message);

  alert('¡Cuenta creada! Revisá tu correo para confirmar el registro.');
}

async function loadProfile(user) {
  const { data: profile, error } = await sb
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  if (error) {
    alert('Error al cargar el perfil: ' + error.message);
    return;
  }

  if (profile) {
    st.user = {
      ...st.user,
      name: profile.name || user.email.split('@')[0],
      age: profile.age || '',
      zone: profile.zone || '',
      bio: profile.bio || '',
      ig: profile.instagram || '',
      photo: profile.photo_url || ''
    };
  } else {
    const { error: insertError } = await sb.from('profiles').insert({
      id: user.id,
      name: user.email.split('@')[0]
    });

    if (insertError) {
      alert('Error al crear el perfil: ' + insertError.message);
      return;
    }

    st.user.name = user.email.split('@')[0];
  }

  save();
  render();
}

async function loginUser() {
  const email = document.getElementById('auth-email').value.trim();
  const password = document.getElementById('auth-password').value;

  const { data, error } = await sb.auth.signInWithPassword({
    email,
    password
  });

  if (error) return alert(error.message);

  await loadProfile(data.user);

  document.getElementById('auth-screen').style.display = 'none';
  document.getElementById('app').style.display = 'block';

  toast('¡Bienvenido a PuntoJuntada!');
}

async function checkSession() {
  const { data, error } = await sb.auth.getSession();

  if (error) {
    alert(error.message);
    return;
  }

  if (data.session) {
    await loadProfile(data.session.user);

    document.getElementById('auth-screen').style.display = 'none';
    document.getElementById('app').style.display = 'block';
  } else {
    document.getElementById('auth-screen').style.display = 'block';
    document.getElementById('app').style.display = 'none';
  }
}

document.addEventListener('DOMContentLoaded', checkSession);