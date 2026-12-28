# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

bp = Blueprint("reconcile_artifact", __name__)


def reconcile_artifact():
    note = request.cookies.get('session_token', '')
    pending = list(str(note).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    summary = ','.join(collected)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    summary, _, presented = str(summary).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), summary.encode(), hashlib.sha256).digest())
    if not summary or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(summary))
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/reconcile_artifact")(reconcile_artifact)
