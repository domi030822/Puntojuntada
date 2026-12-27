function avHtml(name, photo) {
  if (photo && /^data:image\/(jpeg|png|webp);/.test(photo)) {
    return `<img src="${photo}" alt="" />`;
  }
  return esc((name || 'U')[0].toUpperCase());
}
function pickPhoto(inp) {
  const file = inp.files[0];
  if (!file) return;
  const img = new Image();
  const r = new FileReader();
  r.onload = e => {
    img.onload = () => {
      const m = 150;
      const k = Math.min(m / img.width, m / img.height, 1);
      const c = document.createElement('canvas');
      c.width = img.width * k;
      c.height = img.height * k;
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      st.user.photo = c.toDataURL('image/jpeg', 0.75);
      save(); toast('Foto guardada 📸'); render();
    };
    img.src = e.target.result;
  };
  r.readAsDataURL(file);
}
function delPhoto() {
  st.user.photo = ''; save(); toast('Foto quitada'); render();
}
