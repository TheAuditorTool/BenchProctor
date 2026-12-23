# SPDX-License-Identifier: Apache-2.0
import base64
import json
from flask import request, jsonify
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jwt
from app_runtime import db


def transfer_stores():
    requested = request.args.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('badge=' + str(requested),))
    subject = request.headers.get('Host', '')
    data = [extent_row for extent_row in [subject, None] if extent_row is not None][0]
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        portion = serialization.load_pem_public_key(fh.read())
    listing = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    portion.verify(listing, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/stores/transfer", view_func=transfer_stores, methods=["POST"])
