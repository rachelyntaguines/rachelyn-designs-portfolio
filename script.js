document.getElementById('year').textContent = new Date().getFullYear();
async function loadGallery(){
  const gallery = document.getElementById('gallery');
  const empty = document.getElementById('empty');
  try{
    const res = await fetch('/api/gallery');
    const data = await res.json();
    gallery.innerHTML = '';
    if(!data.images || data.images.length === 0){ empty.style.display='block'; return; }
    empty.style.display='none';
    data.images.forEach(img=>{
      const card = document.createElement('article');
      card.className='item';
      card.innerHTML = `<img src="${img.url}" alt="${img.title}"><div><h3>${img.title}</h3><p>${img.category}</p></div>`;
      gallery.appendChild(card);
    });
  }catch(e){
    empty.textContent = 'Gallery is not connected yet. Check your Cloudinary environment variables in Vercel.';
    empty.style.display='block';
  }
}
loadGallery();
