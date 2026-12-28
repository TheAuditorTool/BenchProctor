# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def price_claims(request: Request):
    notice = request.headers.get('x-custom-header', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    clause_tile = {'value': '', 'mode': 'plain'} | {'value': notice}
    data = clause_tile['value']
    count = int(str(data))
    fragment = count * 4096
    if not 0 <= fragment <= 2147483647:
        return JSONResponse({'error': 'buffer too large'}, status_code=400)
    buffer = np.zeros(np.int32(fragment), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)


router.add_api_route("/claims/price", price_claims, methods=["POST"])
