# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import json


router = APIRouter()


async def list_refunds(request: Request):
    posting = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = str(posting)[:1048576]
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/refunds/list", list_refunds, methods=["POST"])
