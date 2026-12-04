
import { NextResponse } from 'next/server';
import pool from '../../../src/lib/db';

export async function GET() {
  try {
    const result = await pool.query('SELECT NOW() AS current_time');

    return NextResponse.json({
      success: true,
      message: 'Connected to PostgreSQL successfully!',
      data: result.rows,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json({
      success: false,
      message: 'Database connection failed',
    }, { status: 500 });
  }
}
