# SPDX-License-Identifier: Apache-2.0
import os
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
import hashlib
from app_runtime import db


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("track_fulfillments", __name__)


@bp.post("/track", endpoint="fulfillments_track")
def track_fulfillments():
    header_value = request.headers.get('X-Custom-Header', '')
    form = FormData(payload=header_value)
    data = form.payload
    token = '%06d' % (int.from_bytes(os.urandom(8), 'big') % 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
