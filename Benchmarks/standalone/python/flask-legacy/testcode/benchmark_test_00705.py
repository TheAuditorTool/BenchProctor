# SPDX-License-Identifier: Apache-2.0
import base64
import json
import os
from flask import request, jsonify
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jwt
from pydantic import create_model
from app_runtime import db


def resume_vouchers(path_param):
    entry = path_param
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    sentence_piece = 'json' if str(entry).lstrip().startswith('{') else 'text'
    match sentence_piece:
        case 'json':
            data = str(entry).strip()
        case _:
            data = str(entry)
    requested = request.args.get('device_token', '')
    if requested:
        quote = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + quote + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        tile_page = serialization.load_pem_public_key(fh.read())
    sample_stack = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    tile_page.verify(sample_stack, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    if claims.get('iss') != 'https://issuer.internal' or claims.get('aud') != 'orders-api':
        return jsonify({'error': 'invalid token'}), 401
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/vouchers/resume/<path:path_param>", view_func=resume_vouchers, methods=["POST"])
