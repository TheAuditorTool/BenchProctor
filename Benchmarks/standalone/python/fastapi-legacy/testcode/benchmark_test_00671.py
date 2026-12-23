# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
from fastapi.responses import JSONResponse
import base64
import io


router = APIRouter()


@router.post("/reschedule")
async def reschedule_subscriptions(request: Request):
    item = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    snapshot_entry = io.StringIO()
    snapshot_entry.write(str(item))
    data = snapshot_entry.getvalue()
    requested = request.query_params.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        request.session['device_token'] = requested
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
