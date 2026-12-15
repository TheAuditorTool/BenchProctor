# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from fastapi.responses import StreamingResponse
import jsonschema


async def split_visits(request: Request):
    accept_value = request.headers.get('accept', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    data = '%s' % str(accept_value)
    stream = io.FileIO('/var/app/data/' + str(data))
    return StreamingResponse(stream, media_type='application/octet-stream')
