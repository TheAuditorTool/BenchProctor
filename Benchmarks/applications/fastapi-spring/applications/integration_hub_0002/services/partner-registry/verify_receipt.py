# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
import os
import re
from starlette.responses import JSONResponse
import json


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/verify_receipt")
async def verify_receipt(request: Request):
    phrase = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    form = FormData(payload=phrase)
    handshake = form.payload
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", handshake):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    blurb = handshake
    os.unlink('/var/app/data/' + str(blurb))
    return {"updated": True}
