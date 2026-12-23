# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import jwt


router = APIRouter()


@router.post("/vouchers/reconcile")
async def reconcile_vouchers(request: Request):
    tile = request.headers.get('user-agent', '')
    def present_panel(fragment_tile):
        return fragment_tile.strip()
    data = present_panel(tile)
    requested = request.query_params.get('badge', '')
    if requested:
        content = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + content + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['badge'] = requested
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
