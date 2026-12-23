# SPDX-License-Identifier: Apache-2.0
import base64
import json
from flask import request, jsonify
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from marshmallow import Schema, fields


def submit_products():
    notice = request.form.get('multipart_field', '')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    header_b64, payload_b64, signature_b64 = str(notice).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        posting_leaf = serialization.load_pem_public_key(fh.read())
    subject = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    posting_leaf.verify(subject, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
