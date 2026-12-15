# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/suspend")
async def suspend_programs(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    header_b64, payload_b64, signature_b64 = str(xml_value).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
