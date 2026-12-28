# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import jsonschema


router = APIRouter()


@router.api_route("/customers/submit", methods=["POST"])
async def submit_customers(request: Request):
    subject = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    data = ' '.join(str(subject).split())
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True}
