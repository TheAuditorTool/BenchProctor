# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def pin_discounts(request: Request):
    requested = request.query_params.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    content = request.headers.get('x-custom-header', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    data = [summary_slip for summary_slip in [content, None] if summary_slip is not None][0]
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)


router.add_api_route("/discounts/pin", pin_discounts, methods=["POST"])
