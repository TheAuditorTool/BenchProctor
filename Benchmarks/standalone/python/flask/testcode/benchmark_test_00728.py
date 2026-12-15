# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import io
import numpy as np
from flask import request, jsonify
import os
import hashlib
import hmac


class ReopenDeposits(MethodView):
    def post(self):
        cookie_value = request.cookies.get('session_token', '')
        match {'value': cookie_value}:
            case {'value': data}:
                pass
        payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
        if not payload_key:
            return jsonify({'error': 'payload signing is not configured'}), 503
        verified_payload, _, presented = str(data).rpartition('.')
        expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
        if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
            return jsonify({'error': 'payload signature mismatch'}), 403
        data = verified_payload
        arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
        return jsonify({'items': int(arr.size)}), 200
