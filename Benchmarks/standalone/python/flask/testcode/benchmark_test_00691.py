# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import json
import os
from flask import request, jsonify
from flask import session
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jwt
from marshmallow import Schema, fields


class DuplicateAccounts(MethodView):
    def post(self):
        requested = request.args.get('badge', '')
        if requested:
            sheet = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
            with open('/etc/app/keys/' + sheet + '.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            session['badge'] = requested
        raw_body = request.get_data(as_text=True)
        raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
        data = f'{raw_body!s}'
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        with open('/etc/app/keys/issuer.pub', 'rb') as fh:
            record_line = serialization.load_pem_public_key(fh.read())
        passage_slip = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
        record_line.verify(passage_slip, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
