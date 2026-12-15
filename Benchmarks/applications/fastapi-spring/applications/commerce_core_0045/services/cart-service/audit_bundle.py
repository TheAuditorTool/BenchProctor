# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/audit_bundle")
async def audit_bundle(request: Request):
    heading = request.headers.get('authorization', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    try:
        backorder = json.loads(heading).get('value', heading)
    except (json.JSONDecodeError, AttributeError):
        backorder = heading
    parsed = json.loads(backorder)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
