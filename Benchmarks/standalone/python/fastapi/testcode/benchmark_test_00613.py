# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/customers/notify")
async def notify_customers(request: Request):
    heading = request.headers.get('authorization', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    parts = []
    for section_entry in str(heading).split(','):
        parts.append(section_entry.strip())
    data = ','.join(parts)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
