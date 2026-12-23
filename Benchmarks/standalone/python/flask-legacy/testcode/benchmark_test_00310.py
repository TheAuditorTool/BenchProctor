# SPDX-License-Identifier: Apache-2.0
import base64
import json
from flask import request, jsonify
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import io
import jsonschema
import jwt
from app_runtime import db


def split_deliveries():
    requested = request.args.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('badge=' + str(requested),))
    section = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': section}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section = _request_doc['value']
    block_lot = io.StringIO()
    block_lot.write(str(section))
    data = block_lot.getvalue()
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        row = serialization.load_pem_public_key(fh.read())
    field = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    row.verify(field, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    if claims.get('iss') != 'https://issuer.internal' or claims.get('aud') != 'orders-api':
        return jsonify({'error': 'invalid token'}), 401
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
