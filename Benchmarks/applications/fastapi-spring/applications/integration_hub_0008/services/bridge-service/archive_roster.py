# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from starlette.responses import PlainTextResponse
from app_runtime import db


router = APIRouter()


@router.post("/archive_roster")
async def archive_roster(request: Request):
    preface = db.fetch_one('SELECT bio FROM profiles LIMIT 1')
    handshake = '%s' % str(preface)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if handshake not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    paragraph = '/var/app/data/' + handshake
    with open(paragraph, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
