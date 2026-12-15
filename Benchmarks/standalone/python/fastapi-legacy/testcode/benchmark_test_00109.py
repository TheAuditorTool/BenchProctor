# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi import HTTPException
import jsonschema
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def list_agreements(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    _request_value.set(xml_value)
    data = _request_value.get()
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    raise HTTPException(status_code=303, headers={'Location': str(processed)})
