# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/plans/rate", methods=["POST"])
async def rate_plans(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    data = ' '.join(str(raw_body).split())
    note = json.JSONDecoder().decode(str(data))
    return JSONResponse({'parsed': str(note)}, status_code=200)
