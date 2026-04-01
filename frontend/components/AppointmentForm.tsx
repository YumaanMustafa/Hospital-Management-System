'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Lock, Activity } from 'lucide-react';
import clsx from 'clsx';

const appointmentSchema = z.object({
    fullName: z.string().min(1, "Full Name is required"),
    age: z.string().min(1, "Age is required"),
    gender: z.string().min(1, "Gender is required"),
    country: z.string().min(1, "Country is required"),
    phoneNumber: z.string().min(1, "Phone Number is required"),
    email: z.string().email("Invalid email address"),
    diabetesType: z.string().optional(),
    currentMedications: z.string().optional(),
    message: z.string().optional(),
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

export default function AppointmentForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitError, setSubmitError] = useState('');

    const { register, handleSubmit, formState: { errors } } = useForm<AppointmentFormValues>({
        resolver: zodResolver(appointmentSchema),
    });

    const onSubmit = async (data: AppointmentFormValues) => {
        setIsSubmitting(true);
        setSubmitError('');
        try {
            // Assuming backend runs on localhost:5000 during dev
            const response = await fetch('http://localhost:5000/api/appointments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...data,
                    age: parseInt(data.age, 10),
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to book appointment');
            }

            setSubmitSuccess(true);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
            setSubmitError(errorMessage);
        } finally {
            setIsSubmitting(false);
        }
    };

    const inputClasses = "w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue focus:border-brand-blue transition-colors text-gray-900 placeholder-gray-400";
    const errorClasses = "text-xs text-red-500 mt-1 absolute -bottom-5 left-1";

    if (submitSuccess) {
        return (
            <div className="bg-white p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] max-w-lg w-full text-center border border-gray-100 relative z-10 mx-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Request Submitted!</h2>
                <p className="text-gray-600 mb-8">Thank you. We have received your appointment request and will contact you shortly.</p>
                <button onClick={() => window.location.href = '/'} className="bg-brand-blue text-white px-8 py-3 rounded-full font-bold hover:bg-brand-dark transition-colors">
                    Return to Home
                </button>
            </div>
        );
    }

    return (
        <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] max-w-xl w-full border border-gray-100 relative z-10 mx-4">
            {/* Header */}
            <div className="flex justify-center items-center gap-2 mb-6 cursor-pointer" onClick={() => window.location.href = '/'}>
                <Activity className="h-7 w-7 text-[#10b981]" />
                <span className="font-extrabold text-2xl text-[#1e293b] tracking-tight">TDC</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-center text-gray-900 mb-8">Appointment Booking</h2>

            {submitError && (
                <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 text-center border border-red-100">
                    {submitError}
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6">
                    <div className="relative pb-2">
                        <input type="text" placeholder="Full Name" {...register('fullName')} className={clsx(inputClasses, errors.fullName && 'border-red-300')} />
                        {errors.fullName && <p className={errorClasses}>{errors.fullName.message}</p>}
                    </div>
                    <div className="relative pb-2">
                        <input type="number" placeholder="Age" {...register('age')} className={clsx(inputClasses, errors.age && 'border-red-300')} />
                        {errors.age && <p className={errorClasses}>{errors.age.message}</p>}
                    </div>

                    <div className="relative pb-2">
                        <select defaultValue="" {...register('gender')} className={clsx(inputClasses, 'appearance-none bg-white', errors.gender && 'border-red-300')}>
                            <option value="" disabled className="text-gray-400">Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                        {/* Custom dropdown arrow */}
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 pt-1 text-gray-500">
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                        </div>
                        {errors.gender && <p className={errorClasses}>{errors.gender.message}</p>}
                    </div>
                    <div className="relative pb-2">
                        <input type="text" placeholder="Country" {...register('country')} className={clsx(inputClasses, errors.country && 'border-red-300')} />
                        {errors.country && <p className={errorClasses}>{errors.country.message}</p>}
                    </div>

                    <div className="relative pb-2">
                        <input type="tel" placeholder="Phone Number" {...register('phoneNumber')} className={clsx(inputClasses, errors.phoneNumber && 'border-red-300')} />
                        {errors.phoneNumber && <p className={errorClasses}>{errors.phoneNumber.message}</p>}
                    </div>
                    <div className="relative pb-2">
                        <input type="email" placeholder="Email" {...register('email')} className={clsx(inputClasses, errors.email && 'border-red-300')} />
                        {errors.email && <p className={errorClasses}>{errors.email.message}</p>}
                    </div>

                    <div className="relative pb-2">
                        <select defaultValue="" {...register('diabetesType')} className={clsx(inputClasses, 'appearance-none bg-white')}>
                            <option value="" disabled>Diabetes Type</option>
                            <option value="Type 1">Type 1</option>
                            <option value="Type 2">Type 2</option>
                            <option value="Gestational">Gestational</option>
                            <option value="Pre-diabetes">Pre-diabetes</option>
                            <option value="None">None</option>
                        </select>
                        {/* Custom dropdown arrow */}
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 pt-1 text-gray-500">
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                        </div>
                    </div>
                    <div className="relative pb-2">
                        <input type="text" placeholder="Current Medications" {...register('currentMedications')} className={inputClasses} />
                    </div>
                </div>

                <div className="relative pb-2">
                    <textarea
                        placeholder="Message / Symptoms"
                        rows={4}
                        {...register('message')}
                        className={clsx(inputClasses, 'resize-none')}
                    />
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#4f80eb] hover:bg-blue-600 text-white py-3.5 rounded-full font-medium transition-colors shadow-md flex justify-center items-center"
                    >
                        {isSubmitting ? (
                            <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        ) : "Submit Appointment Request"}
                    </button>
                </div>
            </form>

            <div className="mt-8 text-center text-xs text-gray-500 space-y-1">
                <p>Your personal and medical data is secure and protected.</p>
                <p>By submitting, you agree to our Privacy Policy.</p>

                <div className="flex items-center justify-center gap-4 mt-6">
                    <div className="flex items-center gap-1.5 bg-gray-100 border border-gray-200 px-3 py-1.5 rounded text-[10px] font-bold text-gray-600">
                        <Lock className="w-3 h-3 text-gray-500" />
                        <span>HIPAA<br />Compliant</span>
                    </div>
                    <p className="text-left text-[11px] leading-tight text-gray-500 max-w-[150px]">
                        Your information is encrypted and safely stored.
                    </p>
                </div>
            </div>
        </div>
    );
}
