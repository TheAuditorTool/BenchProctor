# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/archive")
async def archive_campaigns(request: Request, field: str = Form('')):
    field_value = field
    tile = 'json' if str(field_value).lstrip().startswith('{') else 'text'
    match tile:
        case 'json':
            data = str(field_value).strip()
        case _:
            data = str(field_value)
    phrase_unit = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if phrase_unit is None:
        return JSONResponse({'error': 'not found'}, status_code=404)
    value = phrase_unit['name']
    return JSONResponse({'name': str(value)}, status_code=200)
