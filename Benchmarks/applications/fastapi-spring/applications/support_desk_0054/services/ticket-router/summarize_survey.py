# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import json
from fastapi.responses import JSONResponse
import base64
import jsonschema


router = APIRouter()


@router.api_route("/summarize_survey", methods=["POST"])
async def summarize_survey(request: Request):
    footnote = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': footnote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    footnote = _request_doc['value']
    try:
        inquiry = json.loads(footnote).get('value', footnote)
    except (json.JSONDecodeError, AttributeError):
        inquiry = footnote
    parsed = yaml.safe_load(inquiry)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
