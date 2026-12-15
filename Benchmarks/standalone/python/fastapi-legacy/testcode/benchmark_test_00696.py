# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import jsonschema


async def duplicate_agreements(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    data = '%s' % str(user_id)
    request.session.update({'data': str(data)})
    return {"updated": True}
