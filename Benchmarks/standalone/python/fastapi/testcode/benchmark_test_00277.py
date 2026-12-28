# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import json
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/plans/unlock", methods=["POST"])
async def unlock_plans(request: Request):
    text = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    def adapt_page(page_panel):
        return page_panel.strip()
    data = adapt_page(text)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=False)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
