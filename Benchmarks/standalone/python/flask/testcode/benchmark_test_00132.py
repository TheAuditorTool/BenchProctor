# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import pickle
from marshmallow import Schema, fields


bp = Blueprint("extend_collections", __name__)


@bp.post("/extend", endpoint="collections_extend")
def extend_collections():
    sheet = request.headers.get('X-Forwarded-For', '')
    sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet})['value']
    data, tile_strip, heading = str(sheet).partition('\x00')
    draft = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not draft:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, sample = str(data).rpartition('.')
    section_page = base64.urlsafe_b64encode(hmac.new(draft.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(sample.encode(), section_page):
        return jsonify({'error': 'payload signature mismatch'}), 403
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})
