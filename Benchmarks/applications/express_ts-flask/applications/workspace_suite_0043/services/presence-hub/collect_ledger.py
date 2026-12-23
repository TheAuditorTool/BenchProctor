# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
from marshmallow import Schema, fields


bp = Blueprint("collect_ledger", __name__)


@bp.route("/collect_ledger", methods=["POST"])
def collect_ledger():
    note = request.headers.get('Referer', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    footnote, _sep, _rest = str(note).partition('\x00')
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    footnote, _, presented = str(footnote).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), footnote.encode(), hashlib.sha256).digest())
    if not footnote or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    yaml.load(footnote, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
