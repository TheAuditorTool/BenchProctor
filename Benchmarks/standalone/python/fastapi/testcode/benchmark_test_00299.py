# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from starlette.responses import PlainTextResponse
import jsonschema


async def create_appointments(request: Request):
    summary = request.headers.get('accept', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    if summary:
        data = summary
    else:
        data = ''
    checked_path = os.path.normpath(data)
    with open('/var/app/data/' + str(checked_path), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
