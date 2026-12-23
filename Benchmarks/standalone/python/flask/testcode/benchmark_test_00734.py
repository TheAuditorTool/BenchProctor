# SPDX-License-Identifier: Apache-2.0
import secrets
from flask import Blueprint, request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


bp = Blueprint("merge_bids", __name__)


@bp.post("/bids/merge")
def merge_bids():
    topic = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    data = '%s' % str(topic)
    token = secrets.token_bytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
