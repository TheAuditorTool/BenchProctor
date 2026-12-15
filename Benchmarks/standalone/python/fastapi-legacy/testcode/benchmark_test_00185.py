# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/collections/pin", methods=["POST"])
async def pin_collections(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
    quantities = [int(q) for q in str(xml_value).split(',')]
    total = np.int32(0)
    try:
        with np.errstate(over='raise'):
            for quantity in quantities:
                total = total + np.int32(quantity)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'total too large'}, status_code=400)
    return JSONResponse({'total': int(total)}, status_code=200)
