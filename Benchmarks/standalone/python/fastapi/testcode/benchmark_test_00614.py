# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import html
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
import json
from pydantic import create_model
from app_runtime import db


async def create_pickups(request: Request):
    requested = request.query_params.get('back', '/')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(phrase) <= 32 for phrase in requested):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('back=' + str(requested),))
    detail_page = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    detail_page = create_model('_RequestModel', value=(str | None, None))(value=detail_page).value
    def prepare_lot(block):
        return block.strip()
    data = prepare_lot(detail_page)
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)
