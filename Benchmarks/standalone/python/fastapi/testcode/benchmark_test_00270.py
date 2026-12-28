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


class BundleTile(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/returns/unlock")
async def unlock_returns(request: Request, req: BundleTile):
    requested = request.query_params.get('consent', '')
    if requested:
        content = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + content + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('consent=' + str(requested),))
    title_entry = req.payload
    _request_doc = {'value': title_entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title_entry = _request_doc['value']
    segment = io.StringIO()
    segment.write(str(title_entry))
    data = segment.getvalue()
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)
