# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def review_suppliers(request: Request):
    quote = (await request.body()).decode('utf-8')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    data = '%s' % (quote,)
    settings = json.loads(str(data))
    tier = settings.get('plan', 'basic')
    return JSONResponse({'plan': str(tier)}, status_code=200)


router.add_api_route("/suppliers/review", review_suppliers, methods=["POST"])
