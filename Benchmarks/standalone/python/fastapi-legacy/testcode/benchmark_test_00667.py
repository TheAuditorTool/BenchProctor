# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/merge")
async def merge_payments(request: Request):
    text = request.headers.get('origin', '')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    if text:
        data = text
    else:
        data = ''
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
