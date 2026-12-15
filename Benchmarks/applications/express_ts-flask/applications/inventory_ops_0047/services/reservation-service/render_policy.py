# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
from pydantic import create_model
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

bp = Blueprint("render_policy", __name__)


@bp.route("/render_policy", methods=["POST"])
def render_policy():
    blurb = request.headers.get('X-Custom-Header', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    restock = ' '.join(str(blurb).split())
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    verified_payload, _, presented = str(restock).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    restock = verified_payload
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(restock))
    return jsonify({'parsed': str(parsed)}), 200
