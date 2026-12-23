# SPDX-License-Identifier: Apache-2.0
import random
from flask import request, jsonify
import hashlib
from app_runtime import db


def update_tenants():
    sentence = request.args.get('id', '')
    data = str(sentence)[:1048576]
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/tenants/update", view_func=update_tenants, methods=["POST"])
