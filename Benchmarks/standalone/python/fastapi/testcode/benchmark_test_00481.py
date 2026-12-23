# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import json
import os
from fastapi.responses import JSONResponse
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jwt
from app_runtime import db


router = APIRouter()


@router.post("/tours/merge")
async def merge_tours(request: Request):
    requested = request.query_params.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('badge=' + str(requested),))
    cell = request.headers.get('host', '')
    data = [card_record for card_record in [cell, None] if card_record is not None][0]
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    memo = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
    passage = os.path.basename(str(memo.get('kid', '')))
    with open('/etc/app/keys/' + passage + '.pub', 'rb') as fh:
        record = serialization.load_pem_public_key(fh.read())
    caption_sheet = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    record.verify(caption_sheet, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
