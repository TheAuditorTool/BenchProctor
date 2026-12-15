# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


@router.api_route("/fetch_profile", methods=["POST"])
async def fetch_profile(request: Request):
    snippet = request.cookies.get('session_token', '')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    inquiry = re.fullmatch(r'(.*)', str(snippet), re.DOTALL).group(1)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(inquiry))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
