# SPDX-License-Identifier: Apache-2.0
import random
from flask import Blueprint, request, jsonify
import hashlib
from app_runtime import db


bp = Blueprint("cancel_installments", __name__)


@bp.post("/cancel", endpoint="installments_cancel")
def cancel_installments():
    ua_value = request.headers.get('User-Agent', '')
    parts = str(ua_value).split(',')
    data = ' '.join(parts)
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
