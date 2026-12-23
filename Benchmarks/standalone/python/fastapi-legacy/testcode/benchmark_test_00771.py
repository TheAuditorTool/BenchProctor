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


@router.post("/confirm")
async def confirm_lessons(request: Request):
    part = (await request.body()).decode('utf-8')
    form = FormData(payload=part)
    data = form.payload
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
