# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import jwt
from pydantic import create_model


router = APIRouter()


@router.post("/reconcile")
async def reconcile_forecasts(request: Request):
    cell = request.headers.get('origin', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    try:
        data = json.loads(cell).get('value', cell)
    except (json.JSONDecodeError, AttributeError):
        data = cell
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
