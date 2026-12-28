# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
import os
import hashlib
import hmac
import base64
from marshmallow import Schema, fields


bp = Blueprint("format_ledger", __name__)


def format_ledger(path_param):
    preface = path_param
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    pending = list(str(preface).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    addendum = ','.join(collected)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    addendum, _, presented = str(addendum).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), addendum.encode(), hashlib.sha256).digest())
    if not addendum or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    yaml.load(addendum, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})


bp.post("/format_ledger/<path:path_param>")(format_ledger)
