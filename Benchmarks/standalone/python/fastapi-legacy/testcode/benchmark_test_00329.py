# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/cancel")
async def cancel_fulfillments(request: Request):
    origin_value = request.headers.get('origin', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    reader = make_reader(origin_value)
    data = reader()
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    processed = target
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(processed), quote=True) + '">'
    return HTMLResponse(page)
