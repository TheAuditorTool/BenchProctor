# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
from pydantic import create_model
import importlib


def tidy_entry(content):
    slot_tile = content.pop('__type__', None)
    if slot_tile is None:
        return content
    row, _, segment_row = slot_tile.rpartition('.')
    return getattr(importlib.import_module(row), segment_row)(**content)

bp = Blueprint("rate_payments", __name__)


@bp.post("/rate", endpoint="payments_rate")
def rate_payments():
    posting_slip = (request.form.getlist('tags') or [''])[0]
    posting_slip = create_model('_RequestModel', value=(str | None, None))(value=posting_slip).value
    data = '%s' % (posting_slip,)
    caption_block = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not caption_block:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, memo_batch = str(data).rpartition('.')
    remark_row = base64.urlsafe_b64encode(hmac.new(caption_block.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(memo_batch.encode(), remark_row):
        return jsonify({'error': 'payload signature mismatch'}), 403
    clause_record = json.JSONDecoder(object_hook=tidy_entry).decode(str(data))
    return jsonify({'parsed': str(clause_record)}), 200
