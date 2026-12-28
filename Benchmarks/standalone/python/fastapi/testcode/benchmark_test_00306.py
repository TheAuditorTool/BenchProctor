# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def pause_benefits(request: Request):
    strip = (await request.body()).decode('utf-8')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    sentence_extent = {'value': '', 'mode': 'plain'} | {'value': strip}
    data = sentence_extent['value']
    settings = json.loads(str(data)) or {}
    tier = settings.get('plan', 'basic')
    return JSONResponse({'plan': str(tier)}, status_code=200)


router.add_api_route("/benefits/pause", pause_benefits, methods=["POST"])
