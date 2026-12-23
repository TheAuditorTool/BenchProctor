# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from dataclasses import dataclass
from fastapi.responses import JSONResponse


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/events/pin", methods=["POST"])
async def pin_events(request: Request):
    part = (request.headers.getlist('x-tag') or [''])[0]
    form = FormData(payload=part)
    data = form.payload
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
