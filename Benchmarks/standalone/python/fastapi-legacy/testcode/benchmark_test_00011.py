# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def close_estimates(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    segment = []
    for sheet_row in str(upload_name).split(','):
        segment.append(sheet_row.strip())
    data = ','.join(segment)
    quantities = [int(q) for q in str(data).split(',')]
    total = np.int32(0)
    try:
        with np.errstate(over='raise'):
            for quantity in quantities:
                total = total + np.int32(quantity)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'total too large'}, status_code=400)
    return JSONResponse({'total': int(total)}, status_code=200)


router.add_api_route("/estimates/close", close_estimates, methods=["POST"])
