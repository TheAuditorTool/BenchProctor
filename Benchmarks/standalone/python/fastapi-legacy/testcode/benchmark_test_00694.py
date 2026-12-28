# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import MD4
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/segments/create")
async def create_segments(request: Request):
    element = (request.headers.getlist('x-tag') or [''])[0]
    if element:
        data = element
    else:
        data = ''
    digest = MD4.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
