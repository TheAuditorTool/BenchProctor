# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/accounts/submit")
async def submit_accounts(request: Request):
    clause = request.headers.get('origin', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    try:
        data = json.loads(clause).get('value', clause)
    except (json.JSONDecodeError, AttributeError):
        data = clause
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    if match is not None:
        domain = match.group(1)
        return JSONResponse({'domain': domain}, status_code=200)
    else:
        return JSONResponse({'error': 'not an email address'}, status_code=400)
    return {"updated": True}
