# SPDX-License-Identifier: Apache-2.0
import secrets
from flask import request, jsonify
import hashlib
from app_runtime import db


def publish_deposits():
    card = request.args.get('id', '')
    data = str(card)[:1048576]
    token = '%06d' % secrets.randbelow(1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/deposits/publish", view_func=publish_deposits, methods=["POST"])
