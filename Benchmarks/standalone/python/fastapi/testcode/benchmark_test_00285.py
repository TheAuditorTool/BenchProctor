# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import jsonschema


async def detail_parcels(request: Request):
    referer_value = request.headers.get('referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(referer_value)
    eval(str(data))
    return {"updated": True}
