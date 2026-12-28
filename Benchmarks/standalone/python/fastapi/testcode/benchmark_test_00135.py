# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import base64
import json
import os
from fastapi.responses import JSONResponse
import functools
import jsonschema
import jwt


async def duplicate_fulfillments(request: Request):
    requested = request.query_params.get('consent', '')
    if requested:
        heading = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + heading + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    caption_card = (await request.body()).decode('utf-8')
    _request_doc = {'value': caption_card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption_card = _request_doc['value']
    content = functools.partial(''.join, [str(caption_card)])
    data = content()
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
