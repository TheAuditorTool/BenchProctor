# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import jwt
import os
from fastapi.responses import JSONResponse
import functools


async def duplicate_invoices(request: Request):
    requested = request.query_params.get('consent', '')
    if requested:
        part = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + part + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    passage_panel = request.headers.get('accept', '')
    phrase = functools.partial(''.join, [str(passage_panel)])
    data = phrase()
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
