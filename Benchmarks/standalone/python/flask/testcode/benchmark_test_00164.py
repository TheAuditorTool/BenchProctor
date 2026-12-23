# SPDX-License-Identifier: Apache-2.0
import uuid
from flask import Blueprint, request, jsonify
import hashlib
from app_runtime import db


bp = Blueprint("reschedule_credits", __name__)


@bp.post("/credits/reschedule")
def reschedule_credits():
    topic = request.get_data(as_text=True)
    title_row = []
    for token in str(topic).split(','):
        title_row.append(token.strip())
    data = ','.join(title_row)
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
