# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


def approve_payouts():
    content = request.headers.get('Host', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    data = '%s' % (content,)
    token = '%06d' % (int.from_bytes(os.urandom(8), 'big') % 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/payouts/approve", view_func=approve_payouts, methods=["POST"])
