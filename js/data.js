/* ===================== EDIT YOUR PORTFOLIO HERE =====================
 * Put images in the /images folder. To replace an image, overwrite the file or change the `image` path.
 * ADD a project: copy one { title, category, description, image } object inside `items`.
 * REORDER: move objects up/down. ADD a section: copy a whole section object.
 * layout: 'grid' | 'showcase' (3D packaging) | 'horizontal' (banners) | 'typography'
 * ==================================================================== */
window.PROFILE = {
  name: 'Dharmi Umeshbhai Kalathiya', fullName: 'Dharmi Umeshbhai Kalathiya', title: 'Graphic Designer', year: '2026',
  intro: "I'm a creative Graphic Designer with a passion for exploring new ideas and creating beautiful designs. I enjoy working with Photoshop and CorelDRAW to design logos, posters, social media posts, and more.",
  portrait: 'images/portrait.jpg',
  skills: [{ name: 'Photoshop', level: 90 }, { name: 'CorelDRAW', level: 85 }, { name: 'Adobe Illustrator', level: 75 }], // levels are placeholders
  email: 'kalathiyadharmi1511@gmail.com',
  links: [] // add { label, href } here if you want social links later
};
window.SECTIONS = [
 { id:'social', no:'01', title:'Social Media Posts', layout:'grid', items:[
  { title:'Real Estate Post', category:'Social Media', description:'', image:'images/social-realestate.jpg' },
  { title:'Navratri Post', category:'Social Media', description:'', image:'images/social-navratri.jpg' },
  { title:'Garnier Product Post', category:'Social Media', description:'', image:'images/social-garnier.jpg' }]},
 { id:'packaging', no:'02', title:'Product & Packaging', layout:'showcase', items:[
  { title:'Wild Bean Coffee', category:'Packaging', description:'', image:'images/pack-coffee.jpg' },
  { title:'Crunchitos', category:'Packaging', description:'', image:'images/pack-crunchitos.jpg' },
  { title:'Alpha Kids', category:'Packaging', description:'', image:'images/pack-alphakids.jpg' }]},
 { id:'banners', no:'03', title:'Web Banners', layout:'horizontal', items:[
  { title:'Dream Home Sale Billboard', category:'Web Banner', description:'', image:'images/banner-billboard.jpg' },
  { title:'Home For Sale', category:'Web Banner', description:'', image:'images/banner-homesale.jpg' }]},
 { id:'typography', no:'04', title:'Typography', layout:'typography', items:[
  { title:'Just Do It', category:'Typography', description:'', image:'images/typo-justdoit.jpg' },
  { title:'Shape', category:'Typography', description:'', image:'images/typo-shape.jpg' },
  { title:'Marathi Calligraphy', category:'Typography', description:'', image:'images/typo-marathi.jpg' }]},
 { id:'effects', no:'05', title:'Effects', layout:'grid', items:[
  { title:'Double Exposure', category:'Photoshop Effect', description:'', image:'images/fx-double.jpg' },
  { title:'Glitch Effect', category:'Photoshop Effect', description:'', image:'images/fx-glitch.jpg' },
  { title:'Paper Cut', category:'Photoshop Effect', description:'', image:'images/fx-papercut.jpg' },
  { title:'Halftone', category:'Photoshop Effect', description:'', image:'images/fx-halftone.jpg' },
  { title:'Glow Effect', category:'Photoshop Effect', description:'', image:'images/fx-glow.jpg' },
  { title:'IMG to Portrait', category:'Photoshop Effect', description:'', image:'images/fx-portrait.jpg' },
  { title:'Letter Portrait', category:'Photoshop Effect', description:'', image:'images/fx-letter.jpg' },
  { title:'Cool Clothing', category:'Photoshop Effect', description:'', image:'images/fx-clothing.jpg' },
  { title:'Photo Effect', category:'Photoshop Effect', description:'', image:'images/fx-photo.jpg' }]}
];
