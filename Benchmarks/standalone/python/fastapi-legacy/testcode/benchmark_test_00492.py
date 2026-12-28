# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/timesheets/show", methods=["POST"])
async def show_timesheets(request: Request):
    element = request.headers.get('x-forwarded-host', '')
    present_slip = lambda column_line: column_line.strip()
    data = present_slip(element)
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': data})
    return {"updated": True}
