# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from starlette.responses import PlainTextResponse


router = APIRouter()


@router.post("/annotate_schedule")
async def annotate_schedule(request: Request):
    memo = getattr((await request.form()).get('doc'), 'filename', '')
    pending = list(str(memo).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    addendum = ','.join(collected)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if addendum not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    dossier = '/var/app/data/' + addendum
    with open(dossier, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
