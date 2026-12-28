# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/claims/reopen")
async def reopen_claims(request: Request):
    requested = request.query_params.get('back', '/')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(caption) <= 32 for caption in requested):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('back=' + str(requested),))
    sheet_panel = request.headers.get('referer', '')
    sheet_panel = create_model('_RequestModel', value=(str | None, None))(value=sheet_panel).value
    data = '{}'.format(sheet_panel)
    element = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = element.get(str(data), '/')
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)
