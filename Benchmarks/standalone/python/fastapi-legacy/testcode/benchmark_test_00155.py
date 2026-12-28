# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import base64
import json
from dataclasses import dataclass
from fastapi.responses import JSONResponse
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jsonschema
import jwt
from app_runtime import db


@dataclass
class BundleSheet:
    payload: str
    content_type: str = 'text/plain'

async def approve_surveys(request: Request):
    requested = request.query_params.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
    page = (request.headers.getlist('x-tag') or [''])[0]
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    notice_unit = BundleSheet(payload=page)
    data = notice_unit.payload
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        paragraph = serialization.load_pem_public_key(fh.read())
    sentence_field = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    paragraph.verify(sentence_field, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    if claims.get('iss') != 'https://issuer.internal' or claims.get('aud') != 'orders-api':
        return JSONResponse({'error': 'invalid token'}, status_code=401)
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
