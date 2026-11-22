import { NextResponse } from 'next/server';

type SurveyRequest = {
  userId: string;
  comment: string;
}

export async function POST(request: Request) {

  const body: SurveyRequest = await request.clone().json();

  const springResponse = await fetch(
    `${process.env.SPRING_BOOT_API_BASE_URL}/api/request/survey`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    },
  );

  const data = await springResponse.json();

  const response = NextResponse.json(data, {
  status: springResponse.status,
  });
  
  return response;

}