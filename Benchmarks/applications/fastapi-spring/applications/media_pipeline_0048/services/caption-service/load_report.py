# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from starlette.responses import JSONResponse
from starlette.responses import PlainTextResponse


router = APIRouter()


@router.post("/load_report")
async def load_report(request: Request):
    subject = request.headers.get('x-custom-header', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", subject):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    montage = subject
    with open('/var/app/data/' + str(montage), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
