# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import re
import base64
from pydantic import create_model


bp = Blueprint("render_receipt", __name__)


def render_receipt():
    transcript = request.form.get('field', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    ledger = re.fullmatch(r'(.*)', str(transcript), re.DOTALL).group(1)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    ledger, _, presented = str(ledger).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), ledger.encode(), hashlib.sha256).digest())
    if not ledger or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    yaml.load(ledger, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})


bp.post("/render_receipt")(render_receipt)
