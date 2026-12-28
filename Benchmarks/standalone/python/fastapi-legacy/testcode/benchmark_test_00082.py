# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/reconcile")
async def reconcile_promotions(request: Request):
    requested = request.query_params.get('back', '/')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(element) <= 32 for element in requested):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('back=' + str(requested),))
    slot_batch = request.headers.get('referer', '')
    slot_batch = create_model('_RequestModel', value=(str | None, None))(value=slot_batch).value
    data = '{}'.format(slot_batch)
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)
