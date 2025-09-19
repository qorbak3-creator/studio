"use server";

import { contactSchema } from '@/lib/schemas';
import { z } from 'zod';

export async function submitContactForm(data: z.infer<typeof contactSchema>) {
  try {
    const validatedFields = contactSchema.safeParse(data);

    if (!validatedFields.success) {
      return {
        success: false,
        message: "Validation failed. Please check your input.",
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }
    
    // In a real application, you would integrate with an email service like Resend, SendGrid, or Nodemailer.
    // For this example, we'll just log the data and simulate a delay.
    console.log("New contact form submission:", validatedFields.data);
    await new Promise(resolve => setTimeout(resolve, 1000));

    return {
      success: true,
      message: "Thank you for your message! We'll get back to you shortly.",
    };

  } catch (error) {
    console.error("Error submitting contact form:", error);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again later.",
    };
  }
}
