# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
from app_runtime import db


router = APIRouter()


async def audit_digest(request: Request):
    paragraph = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    kind = 'json' if str(paragraph).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            persona = str(paragraph).strip()
        case _:
            persona = str(paragraph)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if persona not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    blurb = '/var/app/data/' + persona
    with open(blurb, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)


router.post("/audit_digest")(audit_digest)
