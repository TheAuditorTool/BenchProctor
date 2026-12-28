# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse


router = APIRouter()


async def rotate_ledger(request: Request):
    tagline = (await request.json()).get('payload', '')
    rendition = tagline if tagline else 'default'
    base_dir = '/var/app/data'
    montage = os.path.realpath(os.path.join(base_dir, rendition))
    if not montage.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    with open(montage, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)


router.post("/rotate_ledger")(rotate_ledger)
