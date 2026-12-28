# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from itsdangerous import URLSafeSerializer
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import re
import jsonschema
import jwt
from app_runtime import db


class PortfolioBlock(BaseModel):
    payload: str = ''

router = APIRouter()


async def pause_teams(request: Request, req: PortfolioBlock):
    requested = request.query_params.get('badge', '')
    if requested:
        subject = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + subject + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('badge=' + str(requested),))
    sheet_row = req.payload
    _request_doc = {'value': sheet_row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sheet_row = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(sheet_row), re.DOTALL).group(1)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JSONResponse({'error': 'invalid invite'}, status_code=403)
    if not isinstance(invite, dict) or invite.get('iss') != 'https://issuer.internal' or invite.get('aud') != 'orders-api':
        return JSONResponse({'error': 'invalid invite'}, status_code=403)
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)


router.add_api_route("/teams/pause", pause_teams, methods=["POST"])
