# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/normalize_macro")
async def normalize_macro(request: Request):
    blurb = os.environ.get('SUPPORT_INPUT_0062', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", blurb):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    grievance = blurb
    os.unlink('/var/app/data/' + str(grievance))
    return {"updated": True}
