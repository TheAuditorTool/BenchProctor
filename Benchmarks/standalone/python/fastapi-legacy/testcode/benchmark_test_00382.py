# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/badges/reserve", methods=["POST"])
async def reserve_badges(request: Request):
    element = (await request.form()).get('multipart_field', '')
    data = '%s' % (element,)
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            card_part = np.int32(count) * np.int32(4096)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'buffer too large'}, status_code=400)
    buffer = np.zeros(card_part, dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)
