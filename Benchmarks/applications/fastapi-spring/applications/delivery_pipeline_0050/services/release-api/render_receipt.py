# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/render_receipt", methods=["POST"])
async def render_receipt(request: Request):
    headline = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    entries = {'value': headline}
    blurb = entries.get('value', '')
    parsed = yaml.safe_load(blurb)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
