# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/track")
async def track_menus(request: Request):
    item = request.headers.get('origin', '')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    digest = hashlib.blake2b(str(item).encode(), digest_size=32).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
