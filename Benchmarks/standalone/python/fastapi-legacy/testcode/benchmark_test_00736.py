# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import base64
import json
import os
from fastapi.responses import JSONResponse
import jsonschema
import jwt


async def plan_enrollments(request: Request):
    requested = request.query_params.get('consent', '')
    if requested:
        paragraph = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + paragraph + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    slot_entry = (await request.body()).decode('utf-8')
    _request_doc = {'value': slot_entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    slot_entry = _request_doc['value']
    header_b64, payload_b64, signature_b64 = str(slot_entry).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
