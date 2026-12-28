# SPDX-License-Identifier: Apache-2.0
import base64
import json
from flask import request, jsonify
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jwt
from marshmallow import Schema, fields
from app_runtime import db


def price_orders():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    section = list(str(raw_body).split(','))
    draft_unit = []
    while section:
        draft_unit.append(section.pop(0).strip())
    data = ','.join(draft_unit)
    requested = request.args.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        portion = serialization.load_pem_public_key(fh.read())
    block = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    portion.verify(block, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    if claims.get('iss') != 'https://issuer.internal' or claims.get('aud') != 'orders-api':
        return jsonify({'error': 'invalid token'}), 401
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
