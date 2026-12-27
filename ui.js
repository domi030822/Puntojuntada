async function saveProf(e) {
  e.preventDefault();

  const { data: { user } } = await sb.auth.getUser();

  if (!user) {
    return alert('Tenés que iniciar sesión.');
  }

  const profile = {
    id: user.id,
    name: document.getElementById('p-nom').value.trim() || 'Invitado',
    age: parseInt(document.getElementById('p-age').value) || null,
    zone: document.getElementById('p-zon').value.trim(),
    bio: document.getElementById('p-bio').value.trim(),
    instagram: document.getElementById('p-ig').value.trim().replace(/^@/, ''),
    photo_url: st.user.photo || ''
  };

  const { error } = await sb
    .from('profiles')
    .upsert(profile);

  if (error) {
    return alert('Error al guardar: ' + error.message);
  }

  st.user = {
    ...st.user,
    name: profile.name,
    age: profile.age || '',
    zone: profile.zone,
    bio: profile.bio,
    ig: profile.instagram
  };

  save();
  toast('¡Perfil guardado en la nube! ✅');
  render();
}
  e.preventDefault();
  st.user = { ...st.user,
    name: document.getElementById('p-nom').value.trim() || 'Invitado',
    age: document.getElementById('p-age').value.trim(),
    zone: document.getElementById('p-zon').value.trim(),
    bio: document.getElementById('p-bio').value.trim(),
    ig: document.getElementById('p-ig').value.trim().replace(/^@/, '')
  };
  save(); toast('Perfil guardado ✅'); render();
}
function openUser(id) {
  const o = st.outings.find(x => x.id === id); if (!o) return;
  const h = o.host;
  const pic = h.name === st.user.name ? st.user.photo : h.photo;
  const ig = String(h.ig || '').replace(/[^a-zA-Z0-9._]/g, '');
  const igBtn = ig ? `<a href="https://instagram.com/${ig}"
    target="_blank" class="btn" style="display:block;text-align:center;
    text-decoration:none;background:#ec4899;margin-top:10px">
    📸 Ver Instagram (@${esc(ig)})</a>` : `<p style="color:#94a3b8;
    font-size:13px;margin-top:8px">Sin red social vinculada.</p>`;
  document.getElementById('m-user-b').innerHTML = `
    <div class="row"><h3>Perfil</h3>
      <button class="btn" onclick="closeM()">✕</button></div>
    <div class="row" style="justify-content:flex-start;margin:10px 0">
      <div class="avatar" style="width:46px;height:46px">
        ${avHtml(h.name, pic)}</div>
      <div><strong>${esc(h.name)}</strong>
        ${h.age ? '· ' + esc(h.age) + ' años' : ''}<br>
        <small style="color:#94a3b8">📍 ${esc(h.zone || '-')}</small></div>
    </div>
    <p style="background:#0f172a;padding:10px;border-radius:10px">
      ${esc(h.bio || 'Sin descripción.')}</p>${igBtn}
    <p style="font-size:13px;color:#94a3b8;margin-top:12px">
      Van (${o.go.length}/${o.max}): ${o.go.map(esc).join(', ')}</p>`;
  document.getElementById('m-user').classList.add('open');
}
function render() {
  const me = st.user.name || 'Invitado';
  document.getElementById('u-name').innerHTML = `<span class="row"
    style="gap:6px"><span class="avatar" style="width:26px;height:26px;
    font-size:12px">${avHtml(me, st.user.photo)}</span>
    <span style="font-size:14px">${esc(me)}</span></span>`;
  ['home','chat','prof'].forEach(t => document.getElementById('b-' + t)
    .classList.toggle('active', st.tab === t));
  document.getElementById('fab').style.display =
    st.tab === 'home' ? 'block' : 'none';
  const app = document.getElementById('app');
  if (st.tab === 'home') app.innerHTML = viewHome(me);
  else if (st.tab === 'chat') app.innerHTML = viewChat(me);
  else app.innerHTML = viewProf();
}
render();
