# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import jwt
import os
from fastapi.responses import JSONResponse


async def duplicate_programs(request: Request):
    content = request.headers.get('authorization', '')
    present_panel = lambda entry_batch: entry_batch.strip()
    data = present_panel(content)
    requested = request.query_params.get('consent', '')
    if requested:
        heading = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + heading + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
