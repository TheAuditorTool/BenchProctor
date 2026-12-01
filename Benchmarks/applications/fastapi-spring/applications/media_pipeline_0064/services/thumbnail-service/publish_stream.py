# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import re
from pathlib import Path


router = APIRouter()


@router.post("/publish_stream")
async def publish_stream(request: Request):
    caption = getattr((await request.form()).get('doc'), 'filename', '')
    montage = '{}'.format(caption)
    if not re.fullmatch("^(asc|desc|name|created)$", str(montage)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    rendition = montage
    Path('/var/app/data/' + str(rendition)).write_text('data')
    return {"updated": True}
