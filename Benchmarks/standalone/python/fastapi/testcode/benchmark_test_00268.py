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


async def confirm_reservations(request: Request, id: str):
    path_value = id
    form = FormData(payload=path_value)
    data = form.payload
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(processed))
    return {"updated": True}


router.add_api_route("/reservations/confirm/{id:path}", confirm_reservations, methods=["POST"])
