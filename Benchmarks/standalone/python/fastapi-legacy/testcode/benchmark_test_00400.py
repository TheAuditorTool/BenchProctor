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


async def pin_trainings(request: Request):
    clause = request.headers.get('accept', '')
    form = FormData(payload=clause)
    data = form.payload
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/trainings/pin", pin_trainings, methods=["POST"])
