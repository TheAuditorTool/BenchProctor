# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import RedirectResponse
import jsonschema


async def duplicate_ratings(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': forwarded_host}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_host = _request_doc['value']
    data = '%s' % str(forwarded_host)
    return RedirectResponse(url=str(data))
