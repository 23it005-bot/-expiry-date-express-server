/**
 * Item Controller Placeholder
 * Handles CRUD operations for items and expiry dates
 */

// @desc    Get all items
// @route   GET /api/items
// @access  Public
const getItems = async (req, res, next) => {
  try {
    res.status(200).json({ success: true, data: [] });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getItems,
};
