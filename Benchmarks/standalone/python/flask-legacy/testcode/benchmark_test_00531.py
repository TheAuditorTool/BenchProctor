# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import jsonify
import os
import hashlib
import hmac
from marshmallow import Schema, fields


def close_partners(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    verified_payload, _, presented = str(path_value).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    path_value = verified_payload
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(path_value))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
