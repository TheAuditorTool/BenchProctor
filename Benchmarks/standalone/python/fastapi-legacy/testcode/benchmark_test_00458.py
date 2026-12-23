# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import json
import os
from fastapi.responses import JSONResponse
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import io
import jwt
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/pickups/duplicate")
async def duplicate_pickups(request: Request):
    requested = request.query_params.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('badge=' + str(requested),))
    phrase = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    slot_part = io.StringIO()
    slot_part.write(str(phrase))
    data = slot_part.getvalue()
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    chunk = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
    panel = os.path.basename(str(chunk.get('kid', '')))
    with open('/etc/app/keys/' + panel + '.pub', 'rb') as fh:
        item = serialization.load_pem_public_key(fh.read())
    slot_piece = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    item.verify(slot_piece, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
