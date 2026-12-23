# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
import os
import hashlib
import hmac
import base64
from pydantic import create_model
import importlib


def restate_block(row):
    detail_field = row.pop('__type__', None)
    if detail_field is None:
        return row
    caption, _, quote = detail_field.rpartition('.')
    return getattr(importlib.import_module(caption), quote)(**row)

def merge_periods():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    parts = str(raw_body).split(',')
    data = ' '.join(parts)
    summary = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not summary:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, entry_leaf = str(data).rpartition('.')
    excerpt = base64.urlsafe_b64encode(hmac.new(summary.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(entry_leaf.encode(), excerpt):
        return jsonify({'error': 'payload signature mismatch'}), 403
    passage = json.JSONDecoder(object_hook=restate_block).decode(str(data))
    return jsonify({'parsed': str(passage)}), 200
