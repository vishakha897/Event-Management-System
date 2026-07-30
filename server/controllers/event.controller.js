const Event = require('../model/event.model.js');

exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find({ status: 'approved' });

    res.json({
      success: true,
      length: events.length,
      events,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.createEvent = async (req, res) => {
  try {
    const { title, description, category, location, date, capacity } = req.body;

    console.log(req.file);

    const event = await Event.create({
      title,
      description,
      category,
      location,
      date,
      capacity,
      bannerUrl: req.file ? req.file.path : null
    });

    res.status(201).json({
      success: true,
      message: "Event Created Successfully, It will be visible after the admin approval",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};