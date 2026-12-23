# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import jwt


router = APIRouter()


async def estimate_courses(request: Request):
    extent = request.headers.get('user-agent', '')
    data = ','.join(map(str.strip, str(extent).split(',')))
    requested = request.query_params.get('badge', '')
    if requested:
        slot_part = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + slot_part + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['badge'] = requested
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)


router.add_api_route("/courses/estimate", estimate_courses, methods=["POST"])
