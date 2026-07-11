import { Handler } from '@netlify/functions';
import { supabase } from '../../src/db/index'; // Adjust path if necessary

export const handler: Handler = async (event, context) => {
  try {
    // Authentication for admin functions should be implemented here.
    // For example, checking for an admin token in the request headers.

    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .order('date', { ascending: false });

    if (error) {
      console.error("Database query failed:", error);
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "Failed to fetch appointments" }),
      };
    }

    const mappedResult = data.map(app => ({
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
    }));

    return {
      statusCode: 200,
      body: JSON.stringify(mappedResult),
    };
  } catch (error) {
    console.error("Handler error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Internal Server Error" }),
    };
  }
};