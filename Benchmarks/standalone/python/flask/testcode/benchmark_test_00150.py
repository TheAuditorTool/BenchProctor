# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import os
import hashlib
import hmac
import base64
import pickle
from pydantic import create_model


class ResumeShipments(MethodView):
    def post(self):
        nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
        options = {'value': '', 'mode': 'plain'} | {'value': nested_value}
        data = options['value']
        payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
        if not payload_key:
            return jsonify({'error': 'payload signing is not configured'}), 503
        verified_payload, _, presented = str(data).rpartition('.')
        expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
        if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
            return jsonify({'error': 'payload signature mismatch'}), 403
        data = verified_payload
        pickle.loads(base64.b64decode(data))
        return jsonify({"result": "success"})
