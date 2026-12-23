# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import Blueprint, request, jsonify
import hashlib
from app_runtime import db


bp = Blueprint("transfer_packages", __name__)


@bp.post("/packages/transfer")
def transfer_packages():
    quote = request.get_data(as_text=True)
    gather_row = lambda strip_column: strip_column.strip()
    data = gather_row(quote)
    sentence = list(string.ascii_letters + string.digits)
    random.shuffle(sentence)
    token = ''.join(sentence[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
