# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


async def split_agreements(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    data = '{}'.format(raw_body)
    items = str(data).split(',')
    count = np.int16(0)
    for record in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)


router.add_api_route("/agreements/split", split_agreements, methods=["POST"])
