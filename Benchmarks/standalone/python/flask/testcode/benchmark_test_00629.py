# SPDX-License-Identifier: Apache-2.0
import base64
import json
import os
from flask import request, jsonify
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import re
import jwt
from marshmallow import Schema, fields
from app_runtime import db


def list_lots():
    requested = request.args.get('consent', '')
    if requested:
        kid = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + kid + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('consent=' + str(requested),))
    portion = request.headers.get('Referer', '')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    data = re.fullmatch(r'(.*)', str(portion), re.DOTALL).group(1)
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    entry_sheet = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
    kid = os.path.basename(str(entry_sheet.get('kid', '')))
    with open('/etc/app/keys/' + kid + '.pub', 'rb') as fh:
        page = serialization.load_pem_public_key(fh.read())
    column = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    page.verify(column, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/lots/list", view_func=list_lots, methods=["POST"])
