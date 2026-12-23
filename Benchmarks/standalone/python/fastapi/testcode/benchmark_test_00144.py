# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from dataclasses import dataclass
from fastapi.responses import JSONResponse


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/plans/hold/{id:path}")
async def hold_plans(request: Request, id: str):
    quote = id
    form = FormData(payload=quote)
    data = form.payload
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}
