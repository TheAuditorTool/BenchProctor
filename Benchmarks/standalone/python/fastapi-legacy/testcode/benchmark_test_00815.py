# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import json
import os
from fastapi.responses import JSONResponse
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jwt
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/pin")
async def pin_bids(request: Request):
    item = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    data = ' '.join(str(item).split())
    requested = request.query_params.get('device_token', '')
    if requested:
        paragraph_card = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + paragraph_card + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        panel = serialization.load_pem_public_key(fh.read())
    title = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    panel.verify(title, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
