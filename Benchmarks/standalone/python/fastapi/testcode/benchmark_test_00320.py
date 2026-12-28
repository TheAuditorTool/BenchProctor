# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import json
import io
import jwt
from pydantic import create_model


router = APIRouter()


@router.post("/reopen")
async def reopen_expenses(request: Request):
    text = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    note_field = io.StringIO()
    note_field.write(str(text))
    data = note_field.getvalue()
    heading = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + heading + '.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
