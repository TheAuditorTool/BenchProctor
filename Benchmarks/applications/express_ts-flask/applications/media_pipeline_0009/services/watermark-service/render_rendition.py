# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64


bp = Blueprint("render_rendition", __name__)


def render_rendition():
    tagline = request.headers.get('X-Forwarded-Host', '')
    entries = {'value': tagline}
    rendition = entries.get('value', '')
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    rendition, _, presented = str(rendition).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), rendition.encode(), hashlib.sha256).digest())
    if not rendition or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    yaml.load(rendition, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})


bp.add_url_rule("/render_rendition", view_func=render_rendition, methods=["POST"])
