# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import json
from fastapi.responses import JSONResponse
import io


router = APIRouter()


@router.post("/assets/tally")
async def tally_assets(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    buffer = io.StringIO()
    buffer.write(str(xml_value))
    data = buffer.getvalue()
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
