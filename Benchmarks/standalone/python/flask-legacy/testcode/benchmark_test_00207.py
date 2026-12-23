# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import request, jsonify
import os
import hashlib
import hmac
from marshmallow import Schema, fields


def reschedule_patients():
    content = request.headers.get('Referer', '')
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    data, column_part, part = str(content).partition('\x00')
    strip = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not strip:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, text = str(data).rpartition('.')
    card_tile = base64.urlsafe_b64encode(hmac.new(strip.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(text.encode(), card_tile):
        return jsonify({'error': 'payload signature mismatch'}), 403
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
