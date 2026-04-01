import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const appointmentSchema = z.object({
    fullName: z.string().min(1, "Full name is required"),
    age: z.coerce.number().int().positive("Age must be a positive integer"),
    gender: z.string().min(1, "Gender is required"),
    country: z.string().min(1, "Country is required"),
    phoneNumber: z.string().min(1, "Phone number is required"),
    email: z.string().email("Invalid email address"),
    diabetesType: z.string().optional(),
    currentMedications: z.string().optional(),
    message: z.string().optional(),
});

export const bookAppointment = async (req: Request, res: Response): Promise<any> => {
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
        } else {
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
    } catch (error) {
        if (error instanceof z.ZodError) {
            const err = error as z.ZodError<any>;
            return res.status(400).json({ errors: err.errors });
        }
        console.error("Error booking appointment", error);
        return res.status(500).json({ error: "Internal server error" });
    }
};
