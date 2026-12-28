# SPDX-License-Identifier: Apache-2.0
import base64
import json
import os
from flask import request, jsonify
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import io
import jwt
from app_runtime import db


def unlock_locations():
    requested = request.args.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
    auth_header = request.headers.get('Authorization', '')
    quote = io.StringIO()
    quote.write(str(auth_header))
    data = quote.getvalue()
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    block_lot = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
    extent = os.path.basename(str(block_lot.get('kid', '')))
    with open('/etc/app/keys/' + extent + '.pub', 'rb') as fh:
        note = serialization.load_pem_public_key(fh.read())
    record_piece = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    note.verify(record_piece, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/locations/unlock", view_func=unlock_locations, methods=["POST"])
