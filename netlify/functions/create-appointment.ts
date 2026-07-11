import { Handler } from '@netlify/functions';
import { supabase } from '../../src/db/index'; // Adjust path if necessary

export const handler: Handler = async (event, context) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' }),
    };
  }

  try {
    if (!event.body) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Request body is missing" }),
      };
    }

    const { patientName, patientEmail, patientPhone, date, time, service, notes } = JSON.parse(event.body);

    const { data, error } = await supabase
      .from('appointments')
      .insert([{
        patient_name: patientName,
        patient_email: patientEmail,
        patient_phone: patientPhone,
        date: new Date(date).toISOString(),
        time,
        service,
        notes,
        status: 'pending'
      }])
      .select();

    if (error) {
      console.error("Database insert failed:", error);
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "Failed to create appointment" }),
      };
    }

    const app = data[0];
    const result = {
      id: app.id,
      patientName: app.patient_name,
      patientEmail: app.patient_email,
      patientPhone: app.patient_phone,
      date: app.date,
      time: app.time,
      service: app.service,
      notes: app.notes,
      status: app.status,
      createdAt: app.created_at
    };

    const appointmentDate = new Date(date).toLocaleDateString();
    const message = `Hello ${patientName}! 👋\n\nThank you for booking. Your dental appointment is confirmed! 🦷✨\n\n📅 Date: ${appointmentDate}\n⏰ Time: ${time}\n📍 Location: https://www.google.com/maps/place/Bright+Dental+Clinic/@13.1408393,80.1994082,19z/data=!4m6!3m5!1s0x3a52652102ade3f9:0x79e20ab7cbec030e!8m2!3d13.1408393!4d80.2000519!16s%2Fg%2F11tjb_43td?authuser=0&entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D\n\nIf you need to reschedule or cancel, kindly let us know at least 24 hours in advance by replying to this message or calling +91 861 071 8556.\n\nThank you\nDr.Shoban D`;

    console.log(`\n--- AUTOMATED WHATSAPP MESSAGE (Simulated) ---`);
    console.log(`To: ${patientPhone}`);
    console.log(`Message:\n${message}`);
    console.log(`----------------------------------------------\n`);

    const adminMessage = `New Appointment booking\n\nPatient: ${patientName}\nDate: ${appointmentDate}\nTime: ${time}\nService: ${service}\nPhone: ${patientPhone}`;

    console.log(`\n--- ADMIN NOTIFICATION (Simulated) ---`);
    console.log(`To: 9025233127`);
    console.log(`Message:\n${adminMessage}`);
    console.log(`----------------------------------------------\n`);

    // NOTE: To actually send automated WhatsApp messages from the backend,
    // you need a WhatsApp Business API provider like Twilio.
    // This part is commented out as it was in your original server.ts
    /*
    if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
      const client = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

      // Message to Patient
      await client.messages.create({
         body: message,
         from: 'whatsapp:+14155238886', // Your Twilio WhatsApp number
         to: `whatsapp:${patientPhone.startsWith('+') ? patientPhone : '+91' + patientPhone.replace(/[^0-9]/g, '')}`
       });

      // Message to Admin
      await client.messages.create({
         body: adminMessage,
         from: 'whatsapp:+14155238886',
         to: 'whatsapp:+919025233127'
       });
    }
    */

    return {
      statusCode: 200,
      body: JSON.stringify(result),
    };
  } catch (error) {
    console.error("Handler error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Internal Server Error" }),
    };
  }
};