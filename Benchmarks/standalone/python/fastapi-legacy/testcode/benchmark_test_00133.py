# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
import os
from fastapi.responses import JSONResponse
import functools


router = APIRouter()


@router.post("/packages/price")
async def price_packages(request: Request):
    portion_page = request.headers.get('user-agent', '')
    outline_group = functools.partial(''.join, [str(portion_page)])
    data = outline_group()
    panel_extent = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + panel_extent + '.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
