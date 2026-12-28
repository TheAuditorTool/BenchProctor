# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import PlainTextResponse
import jsonschema


async def update_memberships(request: Request):
    part = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    if part:
        data = part
    else:
        data = ''
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
