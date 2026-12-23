# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jwt
from pydantic import create_model


router = APIRouter()


@router.post("/reopen")
async def reopen_rewards(request: Request):
    chunk = ((await request.form()).getlist('tags') or [''])[0]
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = '%s' % str(chunk)
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
