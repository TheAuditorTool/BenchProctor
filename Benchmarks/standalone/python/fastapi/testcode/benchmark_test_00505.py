# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse
import json
import jwt
from pydantic import create_model


router = APIRouter()


@router.post("/prioritize")
async def prioritize_registrations(request: Request):
    heading = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    condense_entry = lambda sentence_extent: sentence_extent.strip()
    data = condense_entry(heading)
    requested = request.query_params.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        request.session['device_token'] = requested
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)
