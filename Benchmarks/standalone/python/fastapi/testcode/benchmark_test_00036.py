# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import jwt
import os
from fastapi.responses import JSONResponse


async def rank_customers(request: Request):
    fragment = request.headers.get('authorization', '')
    reshape_record = lambda tile_entry: tile_entry.strip()
    data = reshape_record(fragment)
    requested = request.query_params.get('consent', '')
    if requested:
        heading = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + heading + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
