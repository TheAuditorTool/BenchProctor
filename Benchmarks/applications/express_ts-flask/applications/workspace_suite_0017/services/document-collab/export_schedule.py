# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("export_schedule", __name__)


@bp.route("/export_schedule", methods=["POST"])
def export_schedule():
    phrase = request.headers.get('Accept', '')
    footnote = RequestPayload(phrase).value
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    footnote, _, presented = str(footnote).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), footnote.encode(), hashlib.sha256).digest())
    if not footnote or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(footnote))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
