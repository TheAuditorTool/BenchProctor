# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import SHA256
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/duplicate")
async def duplicate_events(request: Request):
    content = (request.headers.getlist('x-tag') or [''])[0]
    if content:
        data = content
    else:
        data = ''
    digest = SHA256.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
