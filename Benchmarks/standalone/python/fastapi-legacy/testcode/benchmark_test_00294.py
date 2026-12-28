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


router = APIRouter()


@router.post("/suspend")
async def suspend_vehicles(request: Request):
    requested = request.query_params.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        request.session['consent'] = requested
    page = request.headers.get('origin', '')
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    data = '{}'.format(page)
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    detail_extent = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
    chunk = os.path.basename(str(detail_extent.get('kid', '')))
    with open('/etc/app/keys/' + chunk + '.pub', 'rb') as fh:
        notice = serialization.load_pem_public_key(fh.read())
    sample_lot = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    notice.verify(sample_lot, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
