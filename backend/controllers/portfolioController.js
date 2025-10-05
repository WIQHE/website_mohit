const Portfolio = require('../models/Portfolio');

// @desc    Get all portfolio items
// @route   GET /api/portfolio
// @access  Public
exports.getAllPortfolioItems = async (req, res, next) => {
  try {
    const { type, category } = req.query;
    
    let query = { isPublished: true };
    
    if (type) query.type = type;
    if (category) query.category = category;

    const portfolioItems = await Portfolio.find(query).sort('order -createdAt');

    res.status(200).json({
      success: true,
      count: portfolioItems.length,
      portfolioItems
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get portfolio item by ID
// @route   GET /api/portfolio/:id
// @access  Public
exports.getPortfolioItemById = async (req, res, next) => {
  try {
    const portfolioItem = await Portfolio.findById(req.params.id);

    if (!portfolioItem) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio item not found'
      });
    }

    res.status(200).json({
      success: true,
      portfolioItem
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get portfolio items by type
// @route   GET /api/portfolio/type/:type
// @access  Public
exports.getPortfolioByType = async (req, res, next) => {
  try {
    const portfolioItems = await Portfolio.find({
      type: req.params.type,
      isPublished: true
    }).sort('order -createdAt');

    res.status(200).json({
      success: true,
      count: portfolioItems.length,
      portfolioItems
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create portfolio item
// @route   POST /api/portfolio
// @access  Private (Teacher/Admin)
exports.createPortfolioItem = async (req, res, next) => {
  try {
    // Handle file upload
    if (req.file) {
      req.body.mediaUrl = req.file.path.replace(/\\/g, '/');
    }

    const portfolioItem = await Portfolio.create(req.body);

    res.status(201).json({
      success: true,
      portfolioItem
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update portfolio item
// @route   PUT /api/portfolio/:id
// @access  Private (Teacher/Admin)
exports.updatePortfolioItem = async (req, res, next) => {
  try {
    let portfolioItem = await Portfolio.findById(req.params.id);

    if (!portfolioItem) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio item not found'
      });
    }

    // Handle file upload
    if (req.file) {
      req.body.mediaUrl = req.file.path.replace(/\\/g, '/');
    }

    portfolioItem = await Portfolio.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      portfolioItem
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete portfolio item
// @route   DELETE /api/portfolio/:id
// @access  Private (Teacher/Admin)
exports.deletePortfolioItem = async (req, res, next) => {
  try {
    const portfolioItem = await Portfolio.findById(req.params.id);

    if (!portfolioItem) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio item not found'
      });
    }

    await portfolioItem.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Portfolio item deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
