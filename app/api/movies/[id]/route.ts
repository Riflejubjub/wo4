
import { NextResponse } from "next/server";
import pool from "../../../../src/lib/db";

type RouteContext = {
  params: Promise<{ id: string }>;
};

// GET: แสดงข้อมูลภาพยนตร์ตาม ID
export async function GET(
  request: Request,
  context: RouteContext
) {
  try {
    const { id } = await context.params;

    const result = await pool.query(
      "SELECT * FROM topopening WHERE id = $1",
      [id]
    );

    if (result.rowCount === 0) {
      return NextResponse.json(
        { message: "ไม่พบข้อมูลภาพยนตร์" },
        { status: 404 }
      );
    }

    return NextResponse.json(result.rows[0], {
      status: 200,
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "เกิดข้อผิดพลาด" },
      { status: 500 }
    );
  }
}

// PUT: แก้ไขข้อมูลภาพยนตร์ตาม ID
export async function PUT(
  request: Request,
  context: RouteContext
) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    const allowedFields = [
      "title",
      "movie_info",
      "year",
      "distributor",
      "budget",
      "domestic_opening",
      "domestic_sales",
      "international_sales",
      "world_wide_sales",
      "release_date",
      "genre",
      "running_time",
      "license",
    ];

    const fields = Object.entries(body).filter(
      ([key]) => allowedFields.includes(key)
    );

    if (fields.length === 0) {
      return NextResponse.json(
        { message: "ไม่มีข้อมูลที่ต้องการแก้ไข" },
        { status: 400 }
      );
    }

    const setClause = fields
      .map(([key], index) => `"${key}" = $${index + 1}`)
      .join(", ");

    const values = fields.map(([, value]) => value);
    values.push(id);

    const result = await pool.query(
      `UPDATE topopening SET ${setClause}
       WHERE id = $${values.length}
       RETURNING *`,
      values
    );

    if (result.rowCount === 0) {
      return NextResponse.json(
        { message: "ไม่พบข้อมูลที่ต้องการแก้ไข" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "แก้ไขข้อมูลสำเร็จ",
      data: result.rows[0],
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "เกิดข้อผิดพลาด" },
      { status: 500 }
    );
  }
}

// DELETE: ลบข้อมูลภาพยนตร์ตาม ID
export async function DELETE(
  request: Request,
  context: RouteContext
) {
  try {
    const { id } = await context.params;

    const result = await pool.query(
      "DELETE FROM topopening WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rowCount === 0) {
      return NextResponse.json(
        { message: "ไม่พบข้อมูลที่ต้องการลบ" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "ลบข้อมูลสำเร็จ",
      data: result.rows[0],
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "เกิดข้อผิดพลาด" },
      { status: 500 }
    );
  }
}
