# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/plan")
async def plan_locations(request: Request):
    accept_value = request.headers.get('accept', '')
    def normalize(value):
        return value.strip()
    data = normalize(accept_value)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha3_256').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
