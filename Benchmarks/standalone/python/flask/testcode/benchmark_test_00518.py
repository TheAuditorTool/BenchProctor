# SPDX-License-Identifier: Apache-2.0
import base64
import json
import os
from flask import request, jsonify
from flask import session
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jwt
from marshmallow import Schema, fields


def track_accounts():
    requested = request.args.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        session['badge'] = requested
    portion = request.form.get('multipart_field', '')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    data = str(portion).replace('\x00', '')
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    entry_sheet = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
    section = os.path.basename(str(entry_sheet.get('kid', '')))
    with open('/etc/app/keys/' + section + '.pub', 'rb') as fh:
        listing = serialization.load_pem_public_key(fh.read())
    quote_piece = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    listing.verify(quote_piece, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
