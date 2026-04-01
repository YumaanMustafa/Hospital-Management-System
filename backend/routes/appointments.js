"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const appointmentController_1 = require("../controllers/appointmentController");
const router = (0, express_1.Router)();
router.post('/', appointmentController_1.bookAppointment);
exports.default = router;
//# sourceMappingURL=appointments.js.map