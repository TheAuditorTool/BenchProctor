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


async def assign_listings(request: Request):
    part = (request.headers.getlist('x-tag') or [''])[0]
    form = FormData(payload=part)
    data = form.payload
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/listings/assign", assign_listings, methods=["POST"])
