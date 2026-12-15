# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import hmac
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/reconcile")
async def reconcile_devices(request: Request):
    user_id = request.query_params.get('id', '')
    if user_id:
        data = user_id
    else:
        data = ''
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
