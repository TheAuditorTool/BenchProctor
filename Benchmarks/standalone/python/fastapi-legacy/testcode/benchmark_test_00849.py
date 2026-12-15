# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import io


router = APIRouter()


@router.post("/price")
async def price_contracts(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    buffer = io.StringIO()
    buffer.write(str(tag_header))
    data = buffer.getvalue()
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
