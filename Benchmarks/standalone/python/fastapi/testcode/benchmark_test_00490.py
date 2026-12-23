# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import json
import os
from fastapi.responses import JSONResponse
import re
import jwt
from app_runtime import db


router = APIRouter()


@router.post("/allocations/reserve")
async def reserve_allocations(request: Request):
    requested = request.query_params.get('consent', '')
    if requested:
        record = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + record + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('consent=' + str(requested),))
    cell_entry = request.headers.get('referer', '')
    data = re.fullmatch(r'(.*)', str(cell_entry), re.DOTALL).group(1)
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
