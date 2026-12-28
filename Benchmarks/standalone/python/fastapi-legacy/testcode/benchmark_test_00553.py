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


class LogbookBatch(BaseModel):
    payload: str = ''

router = APIRouter()


async def finalize_branches(request: Request, req: LogbookBatch):
    requested = request.query_params.get('badge', '')
    if requested:
        paragraph = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + paragraph + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('badge=' + str(requested),))
    tile_stack = req.payload
    _request_doc = {'value': tile_stack}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile_stack = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(tile_stack), re.DOTALL).group(1)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)


router.add_api_route("/branches/finalize", finalize_branches, methods=["POST"])
