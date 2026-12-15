# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import hmac
import os
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/suspend")
async def suspend_categories(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = '%s' % (nested_value,)
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
