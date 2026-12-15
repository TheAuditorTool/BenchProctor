# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify
import os
import hashlib
import hmac
import base64


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def batch_benefits():
    upload_name = request.files['upload'].filename
    reader = make_reader(upload_name)
    data = reader()
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    verified_payload, _, presented = str(data).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    data = verified_payload
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200


def init_app(app):
    app.add_url_rule("/benefits/batch", view_func=batch_benefits, methods=["POST"])
