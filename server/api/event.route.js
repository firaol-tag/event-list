const multer = require('multer');
const { createEvent, listEvents, getEventDetails, bookTicket, getBookedTicket, eventByName } = require('./event.controller');

const eventRouter = require('express').Router();
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "server/uploads");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage: storage });
eventRouter.post('/create',upload.fields([{ name: "eimage", maxCount: 1 }]),createEvent);
eventRouter.get('/list', listEvents);
eventRouter.get('/detail/:id', getEventDetails);
eventRouter.post('/ebyname', eventByName);
eventRouter.post("/bookticket",bookTicket);
eventRouter.get("/bookedtickets",getBookedTicket);
module.exports=eventRouter;