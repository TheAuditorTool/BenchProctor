# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import hmac
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/forecasts/reschedule", methods=["POST"])
async def reschedule_forecasts(request: Request):
    listing = request.headers.get('accept', '')
    data = listing if listing else 'default'
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
