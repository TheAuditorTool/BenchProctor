# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/price")
async def price_teams(request: Request):
    snapshot = request.cookies.get('session_token', '')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    try:
        data = json.loads(snapshot).get('value', snapshot)
    except (json.JSONDecodeError, AttributeError):
        data = snapshot
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    exec(str(data))
    return {"updated": True}
