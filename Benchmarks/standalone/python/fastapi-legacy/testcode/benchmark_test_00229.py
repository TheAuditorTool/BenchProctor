# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/submit/{id:path}")
async def submit_bookings(request: Request, id: str):
    chunk = id
    match {'value': chunk}:
        case {'value': data}:
            pass
    requested = request.query_params.get('badge', '')
    if requested:
        paragraph_row = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + paragraph_row + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['badge'] = requested
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
