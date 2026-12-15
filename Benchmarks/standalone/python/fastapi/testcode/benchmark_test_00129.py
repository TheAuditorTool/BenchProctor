# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import base64
from pydantic import create_model


router = APIRouter()


async def pause_proposals(request: Request):
    basic_user = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
    try:
        data = json.loads(basic_user).get('value', basic_user)
    except (json.JSONDecodeError, AttributeError):
        data = basic_user
    settings = json.loads(str(data))
    if settings is not None:
        tier = settings.get('plan', 'basic')
        return JSONResponse({'plan': str(tier)}, status_code=200)
    else:
        return JSONResponse({'error': 'no settings'}, status_code=400)
    return {"updated": True}


router.add_api_route("/proposals/pause", pause_proposals, methods=["POST"])
