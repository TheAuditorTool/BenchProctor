# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


@router.api_route("/validate_header", methods=["POST"])
async def validate_header(request: Request):
    wording = request.query_params.get('id', '')
    _request_doc = {'value': wording}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    wording = _request_doc['value']
    grievance = re.fullmatch(r'(.*)', str(wording), re.DOTALL).group(1)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(grievance))), allow_pickle=False)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
