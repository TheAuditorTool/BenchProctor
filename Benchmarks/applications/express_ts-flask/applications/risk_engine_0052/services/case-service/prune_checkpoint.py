# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import pickle
from marshmallow import Schema, fields


bp = Blueprint("prune_checkpoint", __name__)


def prune_checkpoint():
    memo = request.headers.get('Referer', '')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    parts = str(memo).split(',')
    verdict = ' '.join(parts)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    verdict, _, presented = str(verdict).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verdict.encode(), hashlib.sha256).digest())
    if not verdict or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    pickle.loads(base64.b64decode(verdict))
    return jsonify({"result": "success"})


bp.post("/prune_checkpoint")(prune_checkpoint)
