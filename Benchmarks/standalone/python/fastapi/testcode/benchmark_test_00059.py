# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
import os
from dataclasses import dataclass
from fastapi import Form
from fastapi.responses import JSONResponse


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/tickets/merge", methods=["POST"])
async def merge_tickets(request: Request, field: str = Form('')):
    field_value = field
    form = FormData(payload=field_value)
    data = form.payload
    kid = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + kid + '.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
