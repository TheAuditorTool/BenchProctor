# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import json
import os
from flask import request, jsonify
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding as asym_padding


class SummarizeCoupons(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        data = '%s' % (auth_header,)
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        header = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
        kid = os.path.basename(str(header.get('kid', '')))
        with open('/etc/app/keys/' + kid + '.pub', 'rb') as fh:
            issuer_key = serialization.load_pem_public_key(fh.read())
        signature = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
        issuer_key.verify(signature, (header_b64 + '.' + payload_b64).encode(), asym_padding.PKCS1v15(), hashes.SHA256())
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
