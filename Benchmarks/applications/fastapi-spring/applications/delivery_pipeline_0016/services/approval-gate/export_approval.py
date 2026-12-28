# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def export_approval(request: Request):
    synopsis = request.query_params.get('id', '')
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    parts = []
    for token in str(synopsis).split(','):
        parts.append(token.strip())
    summary = ','.join(parts)
    documents = [json.loads(line) for line in str(summary).splitlines() if line.strip()]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.add_api_route("/export_approval", export_approval, methods=["POST"])
