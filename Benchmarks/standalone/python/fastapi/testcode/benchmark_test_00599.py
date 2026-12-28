# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import io
import jwt
from pydantic import create_model


router = APIRouter()


async def assign_payments(request: Request):
    fragment = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    text_line = io.StringIO()
    text_line.write(str(fragment))
    data = text_line.getvalue()
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)


router.add_api_route("/payments/assign", assign_payments, methods=["POST"])
