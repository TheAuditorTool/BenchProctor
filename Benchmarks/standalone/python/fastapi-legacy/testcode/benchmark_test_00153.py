# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/publish")
async def publish_claims(request: Request):
    sheet = ((await request.form()).getlist('tags') or [''])[0]
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = ' '.join(str(sheet).split())
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JSONResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
