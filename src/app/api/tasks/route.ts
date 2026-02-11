import { NextRequest, NextResponse } from 'next/server';

// This is a simple API route structure for future backend integration
// Currently, the app uses IndexedDB for offline-first functionality

export async function GET(request: NextRequest) {
  // When you add a backend, this would fetch from your database
  return NextResponse.json({
    message: 'API route ready for backend integration',
    note: 'Currently using IndexedDB for offline-first storage',
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // When you add a backend, this would save to your database
    // For now, return success as the client handles IndexedDB
    return NextResponse.json({
      success: true,
      message: 'Task creation handled by client-side IndexedDB',
      data: body,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();

    return NextResponse.json({
      success: true,
      message: 'Task update handled by client-side IndexedDB',
      data: body,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  return NextResponse.json({
    success: true,
    message: 'Task deletion handled by client-side IndexedDB',
    id,
  });
}
