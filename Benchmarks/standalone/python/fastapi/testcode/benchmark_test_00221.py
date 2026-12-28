# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


async def prioritize_assets(request: Request):
    posting = request.headers.get('origin', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    try:
        data = json.loads(posting).get('value', posting)
    except (json.JSONDecodeError, AttributeError):
        data = posting
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1)
    return JSONResponse({'domain': domain}, status_code=200)


router.add_api_route("/assets/prioritize", prioritize_assets, methods=["POST"])
