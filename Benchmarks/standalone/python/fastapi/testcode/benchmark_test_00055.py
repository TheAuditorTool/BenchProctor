# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import base64
import json
from fastapi.responses import JSONResponse
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jsonschema
import jwt
from app_runtime import db


async def unlock_addresses(request: Request):
    phrase = (await request.body()).decode('utf-8')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    caption_panel = list(str(phrase).split(','))
    fragment = []
    while caption_panel:
        fragment.append(caption_panel.pop(0).strip())
    data = ','.join(fragment)
    requested = request.query_params.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        piece_group = serialization.load_pem_public_key(fh.read())
    item_row = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    piece_group.verify(item_row, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
