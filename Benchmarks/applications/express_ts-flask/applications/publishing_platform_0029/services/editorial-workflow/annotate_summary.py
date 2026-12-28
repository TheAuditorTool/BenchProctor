# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("annotate_summary", __name__)


def annotate_summary():
    tagline = request.headers.get('Authorization', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    form = FormData(payload=tagline)
    byline = form.payload
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    byline, _, presented = str(byline).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), byline.encode(), hashlib.sha256).digest())
    if not byline or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(byline))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200


bp.post("/annotate_summary")(annotate_summary)
