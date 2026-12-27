function viewHome(me) {
  const list = st.cat === 'Todas' ? st.outings
    : st.outings.filter(o => o.cat === st.cat);
  const catsHtml = CATS.map(c =>
    `<button class="cat-btn ${st.cat === c.id ? 'active' : ''}"
     onclick="setCat('${c.id}')">${c.txt}</button>`).join('');
  const cards = list.map(o => {
    const ok = o.go.includes(me);
    const pic = o.host.name === me ? st.user.photo : o.host.photo;
    const ig = o.host.ig ? '<br><small style="color:#f472b6">@'
      + esc(o.host.ig) + '</small>' : '';
    return `<div class="card">
      <div class="row"><span class="tag">${esc(o.cat)}</span>
        <span style="font-size:12px;color:#38bdf8">
        👥 ${o.go.length}/${o.max}</span></div>
      <h3 style="margin:6px 0">${esc(o.title)}</h3>
      <p style="font-size:13px;color:#94a3b8;margin:4px 0 10px">
        📍 ${esc(o.place)} · 🕒 ${esc(o.when)}</p>
      <div class="row">
        <div class="row" onclick="openUser(${o.id})">
          <div class="avatar">${avHtml(o.host.name, pic)}</div>
          <span style="font-size:13px"><b>${esc(o.host.name)}</b>
          ${ig}</span>
        </div>
        <button class="btn ${ok ? 'btn-ok' : ''}"
          onclick="join(${o.id})">
          ${ok ? '✓ Me sumé' : 'Unirme'}</button>
      </div></div>`;
  }).join('');
  return `<div class="stats">
      <span><i class="dot"></i><b>14</b> en línea</span>
      <span>·</span><span>👥 <b>128</b> registrados</span>
    </div>
    <div class="cats">${catsHtml}</div>` +
    (cards || '<p style="color:#94a3b8">Sin salidas aún.</p>');
}
