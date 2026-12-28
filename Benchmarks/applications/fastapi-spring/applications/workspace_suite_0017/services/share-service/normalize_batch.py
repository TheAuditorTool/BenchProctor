# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import base64
import jsonschema


router = APIRouter()


@router.api_route("/normalize_batch", methods=["POST"])
async def normalize_batch(request: Request):
    phrase = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    if phrase:
        footnote = phrase
    else:
        footnote = ''
    parsed = yaml.safe_load(footnote)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
