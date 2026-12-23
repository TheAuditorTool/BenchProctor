# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import json
from fastapi.responses import JSONResponse
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from pydantic import create_model


router = APIRouter()


@router.post("/archive")
async def archive_clinics(request: Request):
    tile = (await request.form()).get('multipart_field', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    header_b64, payload_b64, signature_b64 = str(tile).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        notice_field = serialization.load_pem_public_key(fh.read())
    cell = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    notice_field.verify(cell, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
