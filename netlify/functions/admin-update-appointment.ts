import { Handler } from '@netlify/functions';
import { supabase } from '../../src/db/index'; // Adjust path if necessary

export const handler: Handler = async (event, context) => {
  if (event.httpMethod !== 'PATCH') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' }),
    };
  }

  try {
    const idParam = event.path.split('/').pop();
    const id = idParam ? parseInt(idParam) : undefined;

    if (!id || isNaN(id)) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Invalid appointment ID" }),
      };
    }

    if (!event.body) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Request body is missing" }),
      };
    }

    const { status } = JSON.parse(event.body);

    if (!status) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Status is required" }),
      };
    }

    const { data, error } = await supabase
      .from('appointments')
      .update({ status })
      .eq('id', id)
      .select();

    if (error) {
      console.error("Database update failed:", error);
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "Failed to update appointment" }),
      };
    }

    if (data && data.length > 0) {
      const app = data[0];
      return {
        statusCode: 200,
        body: JSON.stringify({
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
        }),
      };
    } else {
      return {
        statusCode: 404,
        body: JSON.stringify({ error: "Not found" }),
      };
    }
  } catch (error) {
    console.error("Handler error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Internal Server Error" }),
    };
  }
};