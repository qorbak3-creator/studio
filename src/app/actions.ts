"use server";

import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters long.' }),
});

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
