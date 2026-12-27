let st = load();
document.getElementById('app').style.display = 'none';
function load() {
  try {
    const s = localStorage.getItem('pj_v1');
    return s ? JSON.parse(s) : structuredClone(DEF);
  } catch { return structuredClone(DEF); }
}
function save() {
  localStorage.setItem('pj_v1', JSON.stringify(st));
}
function esc(t) {
  return String(t || '').replace(/&/g,'&amp;')
    .replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}
function toast(m) {
  const el = document.getElementById('toast');
  el.textContent = m; el.style.display = 'block';
  setTimeout(() => el.style.display = 'none', 2000);
}
function goTab(t) { st.tab = t; save(); render(); }
function setCat(c) { st.cat = c; render(); }
function setRoom(r) { st.room = r; render(); }
function openNew() {
  document.getElementById('m-new').classList.add('open');
}
function closeM() {
  document.querySelectorAll('.modal-bg')
    .forEach(x => x.classList.remove('open'));
}
function join(id) {
  const o = st.outings.find(x => x.id === id);
  if (!o) return;
  const me = st.user.name || 'Invitado';
  const i = o.go.indexOf(me);
  if (i >= 0) { o.go.splice(i, 1); toast('Te bajaste'); }
  else if (o.go.length >= o.max) return toast('Cupo lleno');
  else { o.go.push(me); toast('¡Te sumaste!'); }
  save(); render();
}
