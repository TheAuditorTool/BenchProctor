# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import json
import os
from fastapi.responses import JSONResponse
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from pydantic import create_model


router = APIRouter()


@router.api_route("/budgets/approve", methods=["POST"])
async def approve_budgets(request: Request):
    strip = (await request.form()).get('multipart_field', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    data = str(strip).replace('\x00', '')
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    tile_piece = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
    heading = os.path.basename(str(tile_piece.get('kid', '')))
    with open('/etc/app/keys/' + heading + '.pub', 'rb') as fh:
        cell_piece = serialization.load_pem_public_key(fh.read())
    topic_stack = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    cell_piece.verify(topic_stack, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
