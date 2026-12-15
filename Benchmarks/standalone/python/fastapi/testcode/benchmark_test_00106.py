# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import yaml
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/payouts/merge", methods=["POST"])
async def merge_payouts(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    form = FormData(payload=nested_value)
    data = form.payload
    documents = [doc for doc in yaml.safe_load_all(str(data))]
    return JSONResponse({'documents': len(documents)}, status_code=200)
