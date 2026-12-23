# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def reconcile_release(request: Request):
    caption = request.headers.get('x-forwarded-host', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    parsed = json.JSONDecoder().decode(str(caption))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.add_api_route("/reconcile_release", reconcile_release, methods=["POST"])
