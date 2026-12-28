# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def enrich_header(request: Request):
    tagline = request.headers.get('x-forwarded-host', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    grievance = '{}'.format(tagline)
    parsed = json.loads(grievance)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/enrich_header")(enrich_header)
