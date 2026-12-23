# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


async def tally_vehicles(request: Request):
    notice = request.headers.get('referer', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    data = ','.join(map(str.strip, str(notice).split(',')))
    sample_record = json.loads(data)
    return JSONResponse({'parsed': str(sample_record)}, status_code=200)


router.add_api_route("/vehicles/tally", tally_vehicles, methods=["POST"])
