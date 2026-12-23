# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from dataclasses import dataclass
from fastapi.responses import JSONResponse


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def split_rewards(request: Request):
    clause = (await request.body()).decode('utf-8')
    form = FormData(payload=clause)
    data = form.payload
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha3_256').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/rewards/split", split_rewards, methods=["POST"])
