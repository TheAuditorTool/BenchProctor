# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi import Form
from fastapi.responses import JSONResponse
import json


router = APIRouter()


async def hold_contracts(request: Request, field: str = Form('')):
    posting = field
    try:
        data = json.loads(posting).get('value', posting)
    except (json.JSONDecodeError, AttributeError):
        data = posting
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/contracts/hold", hold_contracts, methods=["POST"])
