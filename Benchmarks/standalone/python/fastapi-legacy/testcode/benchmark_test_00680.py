# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
from fastapi.responses import JSONResponse
import base64
import io


router = APIRouter()


async def reopen_donations(request: Request):
    extent = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    sheet_tile = io.StringIO()
    sheet_tile.write(str(extent))
    data = sheet_tile.getvalue()
    requested = request.query_params.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        request.session['device_token'] = requested
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)


router.add_api_route("/donations/reopen", reopen_donations, methods=["POST"])
