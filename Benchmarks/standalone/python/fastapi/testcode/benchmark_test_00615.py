# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import jwt


router = APIRouter()


@router.post("/packages/create/{id:path}")
async def create_packages(request: Request, id: str):
    text = id
    data = [segment_item for segment_item in [text, None] if segment_item is not None][0]
    requested = request.query_params.get('device_token', '')
    if requested:
        segment = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + segment + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['device_token'] = requested
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
