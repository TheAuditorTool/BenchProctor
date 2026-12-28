# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hmac
import os
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/pin")
async def pin_channels(request: Request):
    posting = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = str(posting)[:1048576]
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), 'sha256').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
