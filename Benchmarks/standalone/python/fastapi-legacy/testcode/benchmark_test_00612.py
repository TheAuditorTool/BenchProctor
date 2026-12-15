# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/tours/pin", methods=["POST"])
async def pin_tours(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    data = str(header_value).replace('\x00', '')
    arr = np.array(json.loads(str(data)))
    return JSONResponse({'items': int(arr.size)}, status_code=200)
