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


async def hold_carriers(request: Request):
    content = request.query_params.get('id', '')
    data = str(content).replace('\x00', '')
    requested = request.query_params.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('device_token=' + str(requested),))
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    item_tile = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
    sheet = os.path.basename(str(item_tile.get('kid', '')))
    with open('/etc/app/keys/' + sheet + '.pub', 'rb') as fh:
        tile = serialization.load_pem_public_key(fh.read())
    cell = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    tile.verify(cell, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)


router.add_api_route("/carriers/hold", hold_carriers, methods=["POST"])
