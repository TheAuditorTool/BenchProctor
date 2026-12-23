# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/products/resume", methods=["POST"])
async def resume_products(request: Request):
    sheet = (await request.form()).get('multipart_field', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    header_b64, payload_b64, signature_b64 = str(sheet).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
