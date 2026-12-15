# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
import hmac
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/invoices/rate")
async def rate_invoices(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    parts = str(tag_header).split(',')
    data = ' '.join(parts)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), lambda: hmac.new(os.environ['DIGEST_KEY'].encode(), digestmod='sha256')).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
