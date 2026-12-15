# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/format_caption")
async def format_caption(request: Request):
    synopsis = (await request.body()).decode('utf-8')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    montage = '{}'.format(synopsis)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", montage):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    rendition = montage
    os.unlink('/var/app/data/' + str(rendition))
    return {"updated": True}
