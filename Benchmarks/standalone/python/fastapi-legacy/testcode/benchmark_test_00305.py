# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/pause")
async def pause_discounts(request: Request, field: str = Form('')):
    field_value = field
    data = str(field_value).replace('\x00', '')
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = result['name']
    return JSONResponse({'name': str(value)}, status_code=200)
