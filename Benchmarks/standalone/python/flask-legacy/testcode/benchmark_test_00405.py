# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import Blueprint, request, jsonify
import hashlib
from app_runtime import db


bp = Blueprint("list_shifts", __name__)


@bp.post("/list", endpoint="shifts_list")
def list_shifts():
    ua_value = request.headers.get('User-Agent', '')
    data = '{}'.format(ua_value)
    pool = list(string.ascii_letters + string.digits)
    random.shuffle(pool)
    token = ''.join(pool[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
