# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify
import os
import hashlib
import hmac
import base64
import io
from marshmallow import Schema, fields


def review_prices():
    quote = request.headers.get('User-Agent', '')
    quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
    phrase_leaf = io.StringIO()
    phrase_leaf.write(str(quote))
    data = phrase_leaf.getvalue()
    subject = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not subject:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, slot = str(data).rpartition('.')
    tile_row = base64.urlsafe_b64encode(hmac.new(subject.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(slot.encode(), tile_row):
        return jsonify({'error': 'payload signature mismatch'}), 403
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
