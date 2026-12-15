# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import jwt


router = APIRouter()


async def notify_discounts(request: Request):
    auth_header = request.headers.get('authorization', '')
    data = ','.join(map(str.strip, str(auth_header).split(',')))
    kid = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + kid + '.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)


router.add_api_route("/discounts/notify", notify_discounts, methods=["POST"])
