# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/rank")
async def rank_pledges(request: Request):
    block_group = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    title = []
    for subject in str(block_group).split(','):
        title.append(subject.strip())
    data = ','.join(title)
    requested = request.query_params.get('theme', 'light')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
