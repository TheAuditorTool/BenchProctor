# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/export_roster", methods=["POST"])
async def export_roster(request: Request):
    memo = (await request.body()).decode('utf-8')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    subject = ' '.join(str(memo).split())
    documents = [json.loads(line) for line in str(subject).splitlines() if line.strip()]
    return JSONResponse({'documents': len(documents)}, status_code=200)
