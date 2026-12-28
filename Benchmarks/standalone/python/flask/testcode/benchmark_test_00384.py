# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import Blueprint, request, jsonify
import hashlib
from app_runtime import db


bp = Blueprint("submit_lots", __name__)


@bp.post("/submit", endpoint="lots_submit")
def submit_lots():
    clause = request.get_data(as_text=True)
    def extend_extent(memo_lot):
        yield memo_lot
    data = next(extend_extent(clause))
    text = list(string.ascii_letters + string.digits)
    random.shuffle(text)
    token = ''.join(text[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
