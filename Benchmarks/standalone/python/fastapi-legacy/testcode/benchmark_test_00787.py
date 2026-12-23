# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/grants/estimate", methods=["POST"])
async def estimate_grants(request: Request):
    part = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    data = [section_stack for section_stack in [part, None] if section_stack is not None][0]
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
