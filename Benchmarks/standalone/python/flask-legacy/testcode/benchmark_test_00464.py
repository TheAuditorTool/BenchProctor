# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
import os
import hashlib
import hmac
import re
import base64
from pydantic import create_model
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

class CloseFleets(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
        data = re.fullmatch(r'(.*)', str(raw_body), re.DOTALL).group(1)
        payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
        if not payload_key:
            return jsonify({'error': 'payload signing is not configured'}), 503
        verified_payload, _, presented = str(data).rpartition('.')
        expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
        if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
            return jsonify({'error': 'payload signature mismatch'}), 403
        data = verified_payload
        parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(data))
        return jsonify({'parsed': str(parsed)}), 200
