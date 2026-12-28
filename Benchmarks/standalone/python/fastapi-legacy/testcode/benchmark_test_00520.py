# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


async def split_deposits(request: Request):
    strip = request.headers.get('x-custom-header', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    try:
        data = json.loads(strip).get('value', strip)
    except (json.JSONDecodeError, AttributeError):
        data = strip
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)


router.add_api_route("/deposits/split", split_deposits, methods=["POST"])
