# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/prune_record", methods=["POST"])
async def prune_record(request: Request):
    summary = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    addendum = [item for item in [summary, None] if item is not None][0]
    documents = [json.loads(line) for line in str(addendum).splitlines() if line.strip()]
    return JSONResponse({'documents': len(documents)}, status_code=200)
