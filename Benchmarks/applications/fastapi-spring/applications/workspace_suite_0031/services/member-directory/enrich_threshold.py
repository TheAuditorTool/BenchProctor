# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse


router = APIRouter()


async def enrich_threshold(request: Request):
    caption = (await request.form()).get('multipart_field', '')
    synopsis = ' '.join(str(caption).split())
    base_dir = '/var/app/data'
    snippet = os.path.realpath(os.path.join(base_dir, synopsis))
    if not snippet.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.unlink(snippet)
    return {"updated": True}


router.post("/enrich_threshold")(enrich_threshold)
