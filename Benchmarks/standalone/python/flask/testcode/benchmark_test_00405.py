# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import json
from flask import request, jsonify
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding as asym_padding
from app_runtime import db


class DetailDrivers(MethodView):
    def post(self):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:detail_drivers',)) or {'value': ''})['value']
        def values(item):
            yield item
        data = next(values(stored_value))
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        with open('/etc/app/keys/issuer.pub', 'rb') as fh:
            issuer_key = serialization.load_pem_public_key(fh.read())
        signature = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
        issuer_key.verify(signature, (header_b64 + '.' + payload_b64).encode(), asym_padding.PKCS1v15(), hashes.SHA256())
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        if claims.get('iss') != 'https://issuer.internal' or claims.get('aud') != 'orders-api':
            return jsonify({'error': 'invalid token'}), 401
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


class StoreDetailDrivers(MethodView):
    def post(self):
        draft = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:detail_drivers', draft))
        return jsonify({'saved': True}), 200
