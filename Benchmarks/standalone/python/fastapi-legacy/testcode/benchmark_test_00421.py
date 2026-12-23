# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
import jsonschema


async def price_forecasts(request: Request):
    element = request.query_params.get('id', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    try:
        data = json.loads(element).get('value', element)
    except (json.JSONDecodeError, AttributeError):
        data = element
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
