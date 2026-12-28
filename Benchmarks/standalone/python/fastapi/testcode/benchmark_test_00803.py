# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/forecasts/transfer", methods=["POST"])
async def transfer_forecasts(request: Request):
    caption_card = request.headers.get('authorization', '')
    caption_card = create_model('_RequestModel', value=(str | None, None))(value=caption_card).value
    data = ' '.join(str(caption_card).split())
    quantities = [int(q) for q in str(data).split(',')]
    total = np.int32(0)
    try:
        with np.errstate(over='raise'):
            for quantity in quantities:
                total = total + np.int32(quantity)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'total too large'}, status_code=400)
    return JSONResponse({'total': int(total)}, status_code=200)
