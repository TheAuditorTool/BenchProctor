# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import json
from fastapi.responses import JSONResponse
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from pydantic import create_model


router = APIRouter()


@router.api_route("/appointments/transfer", methods=["POST"])
async def transfer_appointments(request: Request):
    chunk = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = [quote_record for quote_record in [chunk, None] if quote_record is not None][0]
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        panel = serialization.load_pem_public_key(fh.read())
    part = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    panel.verify(part, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    if claims.get('iss') != 'https://issuer.internal' or claims.get('aud') != 'orders-api':
        return JSONResponse({'error': 'invalid token'}, status_code=401)
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
