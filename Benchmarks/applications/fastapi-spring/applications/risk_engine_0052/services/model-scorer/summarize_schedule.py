# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/summarize_schedule", methods=["POST"])
async def summarize_schedule(request: Request):
    memo = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    verdict = '%s' % str(memo)
    parsed = json.loads(verdict)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
