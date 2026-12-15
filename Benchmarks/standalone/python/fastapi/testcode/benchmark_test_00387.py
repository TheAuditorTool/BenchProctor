# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/rate")
async def rate_bookings(request: Request):
    user_id = request.query_params.get('id', '')
    _request_value.set(user_id)
    data = _request_value.get()
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha256').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
