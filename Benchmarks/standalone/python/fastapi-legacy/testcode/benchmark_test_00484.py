# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import base64
from pydantic import create_model


router = APIRouter()


@router.post("/finalize")
async def finalize_returns(request: Request):
    basic_user = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
    data = str(basic_user).replace('\x00', '')
    settings = json.loads(str(data))
    if settings is None:
        return JSONResponse({'error': 'no settings'}, status_code=400)
    tier = settings.get('plan', 'basic')
    return JSONResponse({'plan': str(tier)}, status_code=200)
