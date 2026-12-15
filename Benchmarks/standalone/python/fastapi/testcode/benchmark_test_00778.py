# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from dataclasses import dataclass
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

async def show_grants(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    form = FormData(payload=user_id)
    data = form.payload
    request.session.update({'data': str(data)})
    return {"updated": True}
