# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse


router = APIRouter()


async def resume_proposals(request: Request):
    tile = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = f'{tile!s}'
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JSONResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})


router.add_api_route("/proposals/resume", resume_proposals, methods=["POST"])
