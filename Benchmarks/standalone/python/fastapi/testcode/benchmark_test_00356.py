# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import zlib
import base64
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/notify")
async def notify_lessons(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = base64.b64decode(raw_body).decode('utf-8', 'ignore')
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JSONResponse({'digest': str(digest)}, status_code=200)
