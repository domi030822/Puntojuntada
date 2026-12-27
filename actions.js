function addOuting(e) {
  e.preventDefault();
  const cat = document.getElementById('n-cat').value;
  const title = document.getElementById('n-tit').value.trim();
  const place = document.getElementById('n-lug').value.trim();
  const when = document.getElementById('n-hor').value.trim();
  const max = +document.getElementById('n-max').value || 8;
  const me = st.user.name || 'Invitado';
  st.outings.unshift({
    id: Date.now(), cat, title, place, when, max,
    go: [me], host: { ...st.user, name: me }
  });
  st.cat = 'Todas'; save(); closeM();
  e.target.reset(); toast('¡Salida publicada!'); render();
}
function sendMsg(e) {
  e.preventDefault();
  const inp = document.getElementById('c-inp');
  const txt = inp.value.trim();
  if (!txt) return;
  st.msgs.push({ room: st.room,
    who: st.user.name || 'Invitado', txt, mine: true });
  inp.value = ''; save(); render();
}
function saveProf(e) {
  e.preventDefault();
  st.user = {
    name: document.getElementById('p-nom').value.trim() || 'Invitado',
    age: document.getElementById('p-age').value.trim(),
    zone: document.getElementById('p-zon').value.trim(),
    bio: document.getElementById('p-bio').value.trim(),
    ig: document.getElementById('p-ig').value.trim().replace(/^@/, '')
  };
  save(); toast('Perfil guardado ✅'); render();
}
function resetDemo() {
  localStorage.removeItem('pj_v1');
  st = load(); toast('Reiniciado'); render();
}
