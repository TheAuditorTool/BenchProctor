# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
import hmac
import os
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/settle")
async def settle_loans(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = str(nested_value)[:1048576]
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), lambda: hmac.new(os.environ['DIGEST_KEY'].encode(), digestmod='sha256')).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
