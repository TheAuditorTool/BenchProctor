# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def duplicate_installments(request: Request):
    section = request.headers.get('accept', '')
    _request_doc = {'value': section}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section = _request_doc['value']
    data = ' '.join(str(section).split())
    item_row = int(str(data))
    text = np.int32(item_row) * np.int32(1999)
    return JSONResponse({'total_cents': int(text)}, status_code=200)


router.add_api_route("/installments/duplicate", duplicate_installments, methods=["POST"])
