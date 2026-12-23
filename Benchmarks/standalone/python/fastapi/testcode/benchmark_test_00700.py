# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from dataclasses import dataclass
from fastapi.responses import JSONResponse
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def pin_suppliers(request: Request):
    passage = request.headers.get('x-forwarded-for', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    form = FormData(payload=passage)
    data = form.payload
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}


router.add_api_route("/suppliers/pin", pin_suppliers, methods=["POST"])
