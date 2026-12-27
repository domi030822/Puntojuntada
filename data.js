const CATS = [
  { id:'Todas', txt:'🔥 Todas' },
  { id:'Fútbol', txt:'⚽ Fútbol' },
  { id:'Bares', txt:'🍻 Bares' },
  { id:'Boliche', txt:'🪩 Boliche' },
  { id:'Cine', txt:'🎬 Cine' },
  { id:'Juegos', txt:'🎮 Juegos' }
];
const DEF = {
  user: { name:'Invitado', age:'24', zone:'CABA',
    bio:'Con ganas de hacer planes nuevos.', ig:'' },
  tab:'home', cat:'Todas', room:'General',
  outings: [
    { id:1, cat:'Fútbol', title:'Fútbol 5 - Faltan 2!',
      place:'Almagro', when:'Hoy 20:00 hs', max:10,
      go:['Lucas M.','Santi R.','Cami V.'],
      host:{ name:'Lucas M.', age:25, zone:'Almagro',
        bio:'Juego los martes, cero mala leche.', ig:'lucasm_ok' } },
    { id:2, cat:'Bares', title:'Birras en patio cervecero',
      place:'Palermo Soho', when:'Viernes 21:30 hs', max:12,
      go:['Sofi G.','Mati D.'],
      host:{ name:'Sofi G.', age:23, zone:'Villa Crespo',
        bio:'Buscando grupo para salir.', ig:'sofigomez.ar' } },
    { id:3, cat:'Cine', title:'Estreno en cine + café',
      place:'Abasto', when:'Sábado 19:00 hs', max:6,
      go:['Tomás B.'],
      host:{ name:'Tomás B.', age:27, zone:'Caballito',
        bio:'Fan del cine.', ig:'' } },
    { id:4, cat:'Juegos', title:'Noche de fichines y pool',
      place:'Centro', when:'Sábado 22:00 hs', max:8,
      go:['Nico F.','Agus T.'],
      host:{ name:'Nico F.', age:22, zone:'San Telmo',
        bio:'Listo para unos fichines.', ig:'nicof_play' } }
  ],
  msgs: [
    { room:'General', who:'Sofi G.', txt:'¿Alguien para tomar algo el viernes?' },
    { room:'Fútbol', who:'Lucas M.', txt:'La cancha es techada ⚽' }
  ]
};
