# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import hmac
import os
from fastapi.responses import JSONResponse
import io


router = APIRouter()


@router.post("/archive")
async def archive_positions(request: Request):
    accept_value = request.headers.get('accept', '')
    buffer = io.StringIO()
    buffer.write(str(accept_value))
    data = buffer.getvalue()
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
