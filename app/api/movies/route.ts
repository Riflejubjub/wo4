
import { NextResponse } from "next/server";
import pool from "../../../src/lib/db";

// GET: แสดงข้อมูลภาพยนตร์ทั้งหมด
export async function GET() {
  try {
    const result = await pool.query(
      "SELECT * FROM topopening ORDER BY id ASC"
    );

    return NextResponse.json(result.rows, {
      status: 200,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "เกิดข้อผิดพลาดในการดึงข้อมูล" },
      { status: 500 }
    );
  }
}

// POST: เพิ่มข้อมูลภาพยนตร์
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = await pool.query(
      `INSERT INTO topopening
       (title, year, genre, distributor)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [
        body.title,
        body.year,
        body.genre,
        body.distributor,
      ]
    );

    return NextResponse.json(
      {
        message: "เพิ่มข้อมูลสำเร็จ",
        data: result.rows[0],
      },
      { status: 201 }
    );

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "เกิดข้อผิดพลาดในการเพิ่มข้อมูล" },
      { status: 500 }
    );
  }
}
