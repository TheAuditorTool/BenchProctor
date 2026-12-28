# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from itsdangerous import URLSafeSerializer
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import io
import jsonschema
import jwt
from app_runtime import db


class BundleSlip(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/benefits/finalize")
async def finalize_benefits(request: Request, req: BundleSlip):
    requested = request.query_params.get('consent', '')
    if requested:
        text = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + text + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('consent=' + str(requested),))
    panel_slip = req.payload
    _request_doc = {'value': panel_slip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel_slip = _request_doc['value']
    fragment = io.StringIO()
    fragment.write(str(panel_slip))
    data = fragment.getvalue()
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JSONResponse({'error': 'invalid invite'}, status_code=403)
    if not isinstance(invite, dict) or invite.get('iss') != 'https://issuer.internal' or invite.get('aud') != 'orders-api':
        return JSONResponse({'error': 'invalid invite'}, status_code=403)
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)
