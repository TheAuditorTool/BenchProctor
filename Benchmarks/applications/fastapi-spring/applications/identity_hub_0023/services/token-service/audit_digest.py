# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import re
import subprocess
from pydantic import create_model


router = APIRouter()


async def audit_digest(request: Request):
    subtitle = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    persona = '{}'.format(subtitle)
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(persona), text=True, capture_output=True)
    return {"updated": True}


router.add_api_route("/audit_digest", audit_digest, methods=["POST"])
