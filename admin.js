const form = document.getElementById('uploadForm');
const statusEl = document.getElementById('status');
form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  statusEl.textContent = 'Uploading...';
  const file = document.getElementById('file').files[0];
  const title = document.getElementById('title').value.trim();
  const category = document.getElementById('category').value;
  try{
    const configRes = await fetch('/api/config');
    const config = await configRes.json();
    const fd = new FormData();
    fd.append('file', file);
    fd.append('upload_preset', config.uploadPreset);
    fd.append('folder', 'portfolio');
    fd.append('context', `title=${title}|category=${category}`);
    const uploadRes = await fetch(`https://api.cloudinary.com/v1_1/${config.cloudName}/image/upload`, { method:'POST', body:fd });
    const result = await uploadRes.json();
    if(!uploadRes.ok) throw new Error(result.error?.message || 'Upload failed');
    statusEl.textContent = 'Uploaded successfully! It may take a few seconds to appear on the homepage.';
    form.reset();
  }catch(err){
    statusEl.textContent = 'Upload failed: ' + err.message;
  }
});
