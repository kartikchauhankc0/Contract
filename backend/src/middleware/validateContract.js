module.exports = (req, res, next) => {
  const { title, startDate, endDate } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
    return res.status(400).json({
      message: "Start date cannot be after end date",
    });
  }

  next();
};