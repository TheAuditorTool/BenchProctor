# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import zlib
from fastapi.responses import JSONResponse
import io


router = APIRouter()


@router.post("/cancel")
async def cancel_customers(request: Request):
    accept_value = request.headers.get('accept', '')
    buffer = io.StringIO()
    buffer.write(str(accept_value))
    data = buffer.getvalue()
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JSONResponse({'digest': str(digest)}, status_code=200)
