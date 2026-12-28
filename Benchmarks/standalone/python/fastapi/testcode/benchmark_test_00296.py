# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import hmac
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/transfers/duplicate", methods=["POST"])
async def duplicate_transfers(request: Request):
    detail = request.headers.get('accept', '')
    remark_part = []
    for extent in str(detail).split(','):
        remark_part.append(extent.strip())
    data = ','.join(remark_part)
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
