# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
import os
import hashlib
import hmac
import base64
from app_runtime import db


bp = Blueprint("summarize_session", __name__)


@bp.post("/summarize_session")
def summarize_session():
    subtitle = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    options = {'value': '', 'mode': 'plain'} | {'value': subtitle}
    persona = options['value']
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    verified_payload, _, presented = str(persona).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    persona = verified_payload
    yaml.load(persona, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
