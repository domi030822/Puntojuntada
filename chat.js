function viewChat(me) {
  const rms = ['General','Fútbol','Bares','Boliche','Cine','Juegos'];
  const tabs = rms.map(r =>
    `<button class="cat-btn ${st.room === r ? 'active' : ''}"
     onclick="setRoom('${r}')"># ${r}</button>`).join('');
  const list = st.msgs.filter(m => m.room === st.room).map(m => {
    const mine = m.mine || m.who === me;
    return `<div class="msg ${mine ? 'mine' : ''}">
      <div style="font-size:11px;font-weight:700;
      color:${mine ? '#e0e7ff' : '#f472b6'}">${esc(m.who)}</div>
      ${esc(m.txt)}</div>`;
  }).join('');
  return `<div class="cats">${tabs}</div>
    <div style="margin-bottom:65px">${list || 'Sin mensajes.'}</div>
    <form class="chat-bar" onsubmit="sendMsg(event)">
      <input id="c-inp" placeholder="Mensaje en #${esc(st.room)}..."
        required style="margin:0;flex:1" />
      <button class="btn" type="submit">Enviar</button></form>`;
}
function viewProf() {
  const u = st.user;
  const del = u.photo ? `<button type="button" class="btn"
    style="background:#334155" onclick="delPhoto()">Quitar</button>` : '';
  return `<div class="card"><h3>Tu Perfil</h3>
    <div class="row" style="justify-content:flex-start;margin:10px 0">
      <div class="avatar" style="width:60px;height:60px;font-size:22px">
        ${avHtml(u.name, u.photo)}</div>
      <label class="btn" style="margin:0;cursor:pointer">
        📸 Subir foto<input type="file" accept="image/*"
        onchange="pickPhoto(this)" style="display:none" /></label>
      ${del}
    </div>
    <form onsubmit="saveProf(event)">
      <label>Nombre</label>
      <input id="p-nom" value="${esc(u.name)}" required />
      <label>Edad</label>
      <input id="p-age" type="number" value="${esc(u.age)}" />
      <label>Barrio / Zona</label>
      <input id="p-zon" value="${esc(u.zone)}" />
      <label>Sobre vos</label>
      <textarea id="p-bio" rows="2">${esc(u.bio)}</textarea>
      <label>Instagram (opcional, sin @)</label>
      <input id="p-ig" value="${esc(u.ig)}" placeholder="tu_usuario" />
      <button class="btn" style="width:100%">Guardar cambios</button>
    </form>
    <button class="btn" onclick="resetDemo()" style="width:100%;
      margin-top:8px;background:#334155">Reiniciar demo</button>
  </div>`;
}
