import { NextRequest, NextResponse } from 'next/server';

interface FormData {
  name: string;
  phoneNumber: string;
  emailAddress: string;
  bankAccount: string;
  businessName: string;
  businessLocation: string;
  businessSector: string;
}

interface AirtableResponse {
  id: string;
  fields: Record<string, any>;
  createdTime: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: FormData = await request.json();
    console.log('Received body:', body);
    const { name, phoneNumber, emailAddress, bankAccount, businessName, businessLocation, businessSector } = body;

    if (!name || !phoneNumber || !emailAddress || !bankAccount || !businessName || !businessLocation || !businessSector) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailAddress)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
    }

    const airtableUrl = `https://api.airtable.com/v0/${process.env.AIRTABLE_BASE_ID}/${process.env.AIRTABLE_TABLE_NAME}`;
    console.log('Airtable URL:', airtableUrl);
    const response = await fetch(airtableUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.AIRTABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fields: {
          'Name': name,
          'Phone Number': phoneNumber,
          'Email Address': emailAddress,
          'Bank Account': bankAccount,
          'Business Name': businessName,
          'Business Location': businessLocation,
          'Business Sector': businessSector
        },
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('Airtable API error:', error);
      console.error('Sent data:', {
        'Name': name,
        'Phone Number': phoneNumber,
        'Email Address': emailAddress,
        'Bank Account': bankAccount,
        'Business Name': businessName,
        'Business Location': businessLocation,
        'Business Sector': businessSector
      });
      return NextResponse.json(
        { error: `Failed to submit to Airtable: ${error.error?.message || 'Unknown error'}` },
        { status: response.status }
      );
    }

    const data: AirtableResponse = await response.json();
    return NextResponse.json(
      { success: true, message: 'Application submitted successfully', id: data.id },
      { status: 200 }
    );
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}