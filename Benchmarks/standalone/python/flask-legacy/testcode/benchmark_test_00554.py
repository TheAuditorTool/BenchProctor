# SPDX-License-Identifier: Apache-2.0
import os
import base64
from flask import Blueprint, request, jsonify
import hashlib
from app_runtime import db


bp = Blueprint("summarize_positions", __name__)


@bp.post("/positions/summarize")
def summarize_positions():
    raw_body = request.get_data(as_text=True)
    data = ' '.join(str(raw_body).split())
    chars = list(base64.b32encode(os.urandom(20)).decode())
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
