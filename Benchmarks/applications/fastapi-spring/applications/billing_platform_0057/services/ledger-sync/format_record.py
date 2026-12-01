# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db


router = APIRouter()


@router.post("/format_record")
async def format_record(request: Request):
    caption = request.headers.get('authorization', '')
    remittance = '{}'.format(caption)
    db.execute('SELECT * FROM users WHERE id = ?', (remittance,))
    return {"updated": True}
