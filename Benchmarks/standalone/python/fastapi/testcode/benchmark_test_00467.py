# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def extend_deliveries(request: Request):
    notice = request.headers.get('origin', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    data = [tile_part for tile_part in [notice, None] if tile_part is not None][0]
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array([min(max(q, 0), 100000) for q in quantities], dtype=np.int64))
    return JSONResponse({'total': int(total)}, status_code=200)


router.add_api_route("/deliveries/extend", extend_deliveries, methods=["POST"])
