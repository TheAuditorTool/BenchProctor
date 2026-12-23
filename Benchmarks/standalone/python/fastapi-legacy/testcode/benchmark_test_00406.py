# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/resume")
async def resume_partners(request: Request):
    sheet = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    content_row = list(str(sheet).split(','))
    paragraph = []
    while content_row:
        paragraph.append(content_row.pop(0).strip())
    data = ','.join(paragraph)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JSONResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
