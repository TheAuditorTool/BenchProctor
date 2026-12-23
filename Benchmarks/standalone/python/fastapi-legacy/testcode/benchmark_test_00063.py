# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/courses/pin/{id:path}")
async def pin_courses(request: Request, id: str):
    chunk = id
    match {'value': chunk}:
        case {'value': data}:
            pass
    requested = request.query_params.get('badge', '')
    if requested:
        chunk_field = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + chunk_field + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['badge'] = requested
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
