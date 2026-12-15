# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import re


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def reserve_milestones(request: Request):
    ua_value = request.headers.get('user-agent', '')
    form = FormData(payload=ua_value)
    data = form.payload
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    request.session['data'] = str(processed)
    return {"updated": True}


router.add_api_route("/milestones/reserve", reserve_milestones, methods=["POST"])
