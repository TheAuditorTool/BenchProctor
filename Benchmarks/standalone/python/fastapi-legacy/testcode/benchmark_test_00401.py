# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/timesheets/create", methods=["POST"])
async def create_timesheets(request: Request):
    phrase_part = request.headers.get('x-forwarded-for', '')
    phrase_part = create_model('_RequestModel', value=(str | None, None))(value=phrase_part).value
    data = '%s' % str(phrase_part)
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
