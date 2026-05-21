const { v2: cloudinary } = require('cloudinary');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

module.exports = async function handler(req, res) {
  try {
    const result = await cloudinary.search
      .expression('folder:portfolio AND resource_type:image')
      .sort_by('created_at','desc')
      .max_results(60)
      .with_field('context')
      .execute();

    const images = result.resources.map((img) => ({
      url: img.secure_url.replace('/upload/', '/upload/f_auto,q_auto,w_1200/'),
      title: img.context?.custom?.title || 'Untitled Design',
      category: img.context?.custom?.category || 'Portfolio',
      created_at: img.created_at,
    }));
    res.status(200).json({ images });
  } catch (error) {
    res.status(500).json({ error: error.message, images: [] });
  }
}
