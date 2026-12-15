# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def review_units(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    try:
        data = json.loads(forwarded_host).get('value', forwarded_host)
    except (json.JSONDecodeError, AttributeError):
        data = forwarded_host
    arr = np.array(json.loads(str(data)))
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.add_api_route("/units/review", review_units, methods=["POST"])
