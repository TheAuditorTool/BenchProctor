# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi import Form
from fastapi.responses import JSONResponse
from app_runtime import db


async def unlock_parcels(request: Request, field: str = Form('')):
    field_value = field
    page = 'json' if str(field_value).lstrip().startswith('{') else 'text'
    match page:
        case 'json':
            data = str(field_value).strip()
        case _:
            data = str(field_value)
    panel_page = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = panel_page['name']
    return JSONResponse({'name': str(value)}, status_code=200)
