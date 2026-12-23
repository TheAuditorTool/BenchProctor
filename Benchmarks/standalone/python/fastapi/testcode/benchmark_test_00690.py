# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import json
import jwt
from pydantic import create_model


async def update_memberships(request: Request):
    passage = request.headers.get('origin', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    try:
        data = json.loads(passage).get('value', passage)
    except (json.JSONDecodeError, AttributeError):
        data = passage
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
