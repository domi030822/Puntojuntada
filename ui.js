function openUser(id) {
  const o = st.outings.find(x => x.id === id);
  if (!o) return;
  const h = o.host;
  const ig = String(h.ig || '').replace(/[^a-zA-Z0-9._]/g, '');
  const igBtn = ig
    ? `<a href="https://instagram.com/${ig}" target="_blank"
        class="btn" style="display:block;text-align:center;
        text-decoration:none;background:#ec4899;margin-top:10px">
        📸 Ver Instagram (@${esc(ig)})</a>`
    : `<p style="color:#94a3b8;font-size:13px;margin-top:8px">
        Sin red social vinculada.</p>`;
  document.getElementById('m-user-b').innerHTML = `
    <div class="row"><h3>Perfil</h3>
      <button class="btn" onclick="closeM()">✕</button></div>
    <p style="margin:10px 0"><strong>${esc(h.name)}</strong>
      ${h.age ? '· ' + esc(h.age) + ' años' : ''}
      · 📍 ${esc(h.zone || '-')}</p>
    <p style="background:#0f172a;padding:10px;border-radius:10px">
      ${esc(h.bio || 'Sin descripción.')}</p>
    ${igBtn}
    <p style="font-size:13px;color:#94a3b8;margin-top:12px">
      Van (${o.go.length}/${o.max}): ${o.go.map(esc).join(', ')}</p>`;
  document.getElementById('m-user').classList.add('open');
}
function render() {
  const me = st.user.name || 'Invitado';
  document.getElementById('u-name').textContent = '👤 ' + me;
  ['home','chat','prof'].forEach(t =>
    document.getElementById('b-' + t)
      .classList.toggle('active', st.tab === t));
  document.getElementById('fab').style.display =
    st.tab === 'home' ? 'block' : 'none';
  const app = document.getElementById('app');
  if (st.tab === 'home') app.innerHTML = viewHome(me);
  else if (st.tab === 'chat') app.innerHTML = viewChat(me);
  else app.innerHTML = viewProf();
}
render();
