# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import hmac
import os
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/warehouses/merge", methods=["POST"])
async def merge_warehouses(request: Request):
    notice = (await request.body()).decode('utf-8')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    data = re.fullmatch(r'(.*)', str(notice), re.DOTALL).group(1)
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
