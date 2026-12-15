# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


router = APIRouter()


@router.post("/plans/approve")
async def approve_plans(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    strip_value = lambda v: v.strip()
    data = strip_value(header_value)
    db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': data, 'id': 1}])
    db_conn.commit()
    return {"updated": True}
