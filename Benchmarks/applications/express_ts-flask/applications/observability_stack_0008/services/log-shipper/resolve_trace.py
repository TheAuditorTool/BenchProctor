# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
import os
import hashlib
import hmac
import base64
from app_runtime import db


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("resolve_trace", __name__)


def resolve_trace():
    preface = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    gauge = RequestPayload(preface).value
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    gauge, _, presented = str(gauge).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), gauge.encode(), hashlib.sha256).digest())
    if not gauge or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    yaml.load(gauge, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})


bp.post("/resolve_trace")(resolve_trace)
