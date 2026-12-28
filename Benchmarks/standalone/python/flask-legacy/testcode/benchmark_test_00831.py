# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import json
from dataclasses import dataclass
from flask import request, jsonify
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jwt
from app_runtime import db


@dataclass
class DocketLot:
    payload: str
    content_type: str = 'text/plain'

class AssignFleets(MethodView):
    def post(self):
        requested = request.args.get('consent', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
        extent = (request.headers.getlist('X-Tag') or [''])[0]
        subject_block = DocketLot(payload=extent)
        data = subject_block.payload
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        with open('/etc/app/keys/issuer.pub', 'rb') as fh:
            quote = serialization.load_pem_public_key(fh.read())
        item = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
        quote.verify(item, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
