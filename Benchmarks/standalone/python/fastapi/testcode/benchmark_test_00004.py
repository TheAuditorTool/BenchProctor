# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import json
from fastapi.responses import JSONResponse
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jwt
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/branches/transfer", methods=["POST"])
async def transfer_branches(request: Request):
    requested = request.query_params.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
    segment = request.headers.get('x-forwarded-for', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = '%s' % str(segment)
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        sheet_stack = serialization.load_pem_public_key(fh.read())
    snapshot_unit = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    sheet_stack.verify(snapshot_unit, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    if claims.get('iss') != 'https://issuer.internal' or claims.get('aud') != 'orders-api':
        return JSONResponse({'error': 'invalid token'}, status_code=401)
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
