# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


async def merge_policy(request: Request):
    heading = request.headers.get('origin', '')
    parsed = json.JSONDecoder().decode(str(heading))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.add_api_route("/merge_policy", merge_policy, methods=["POST"])
