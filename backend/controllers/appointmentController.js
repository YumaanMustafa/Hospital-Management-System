"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookAppointment = void 0;
const client_1 = require("@prisma/client");
const zod_1 = require("zod");
const prisma = new client_1.PrismaClient();
const appointmentSchema = zod_1.z.object({
    fullName: zod_1.z.string().min(1, "Full name is required"),
    age: zod_1.z.coerce.number().int().positive("Age must be a positive integer"),
    gender: zod_1.z.string().min(1, "Gender is required"),
    country: zod_1.z.string().min(1, "Country is required"),
    phoneNumber: zod_1.z.string().min(1, "Phone number is required"),
    email: zod_1.z.string().email("Invalid email address"),
    diabetesType: zod_1.z.string().optional(),
    currentMedications: zod_1.z.string().optional(),
    message: zod_1.z.string().optional(),
});
const bookAppointment = async (req, res) => {
    try {
        const validatedData = appointmentSchema.parse(req.body);
        let patient = await prisma.patient.findUnique({
            where: { email: validatedData.email }
        });
        if (!patient) {
            patient = await prisma.patient.create({
                data: {
                    fullName: validatedData.fullName,
                    age: validatedData.age,
                    gender: validatedData.gender,
                    country: validatedData.country,
                    phoneNumber: validatedData.phoneNumber,
                    email: validatedData.email,
                    diabetesType: validatedData.diabetesType,
                    currentMedications: validatedData.currentMedications,
                }
            });
        }
        else {
            patient = await prisma.patient.update({
                where: { email: validatedData.email },
                data: {
                    fullName: validatedData.fullName,
                    age: validatedData.age,
                    gender: validatedData.gender,
                    country: validatedData.country,
                    phoneNumber: validatedData.phoneNumber,
                    diabetesType: validatedData.diabetesType,
                    currentMedications: validatedData.currentMedications,
                }
            });
        }
        const appointment = await prisma.appointment.create({
            data: {
                patientId: patient.id,
                message: validatedData.message,
            }
        });
        return res.status(201).json({ message: "Appointment requested successfully", appointmentId: appointment.id });
    }
    catch (error) {
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({ errors: error.errors });
        }
        console.error("Error booking appointment", error);
        return res.status(500).json({ error: "Internal server error" });
    }
};
exports.bookAppointment = bookAppointment;
//# sourceMappingURL=appointmentController.js.map