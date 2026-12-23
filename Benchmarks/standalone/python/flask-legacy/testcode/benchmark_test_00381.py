# SPDX-License-Identifier: Apache-2.0
import secrets
from flask import request, jsonify
import hashlib
from app_runtime import db


def rank_orders():
    block = request.headers.get('User-Agent', '')
    data = '{}'.format(block)
    token = secrets.token_bytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/orders/rank", view_func=rank_orders, methods=["POST"])
