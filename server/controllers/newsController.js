const News = require("../models/News");

// GET all news
const getNews = async (req, res) => {
  try {
    const news = await News.find().sort({ createdAt: -1 });

    res.json(news);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// CREATE news
const createNews = async (req, res) => {
  try {
    const { title, content, image } = req.body;

    const news = new News({
      title,
      content,
      image,
    });

    const savedNews = await news.save();

    res.status(201).json(savedNews);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getNews,
  createNews,
};