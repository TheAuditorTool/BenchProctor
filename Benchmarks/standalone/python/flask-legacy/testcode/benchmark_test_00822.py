# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import json
from flask import request, jsonify
from flask import session
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jwt


class RestoreBudgets(MethodView):
    def post(self):
        requested = request.args.get('device_token', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
            session['device_token'] = requested
        summary = (request.get_json(silent=True) or {}).get('payload', '')
        data, note_stack, draft = str(summary).partition('\x00')
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        with open('/etc/app/keys/issuer.pub', 'rb') as fh:
            field = serialization.load_pem_public_key(fh.read())
        row = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
        field.verify(row, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
