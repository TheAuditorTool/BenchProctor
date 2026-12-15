# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import re


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/tally")
async def tally_drivers(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    form = FormData(payload=multipart_value)
    data = form.payload
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    os.unlink('/var/app/data/' + str(processed))
    return {"updated": True}
