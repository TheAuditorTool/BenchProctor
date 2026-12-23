# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import pickle
from marshmallow import Schema, fields


bp = Blueprint("rotate_record", __name__)


@bp.route("/rotate_record", methods=["POST"])
def rotate_record():
    subtitle = request.files['upload'].read().decode('utf-8', 'ignore')
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    persona = ' '.join(str(subtitle).split())
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    persona, _, presented = str(persona).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), persona.encode(), hashlib.sha256).digest())
    if not persona or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    pickle.loads(base64.b64decode(persona))
    return jsonify({"result": "success"})
