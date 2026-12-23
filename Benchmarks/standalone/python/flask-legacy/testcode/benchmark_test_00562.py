# SPDX-License-Identifier: Apache-2.0
import random
from flask import jsonify
import hashlib
from app_runtime import db


def estimate_parcels(path_param):
    extent = path_param
    parts = []
    for token in str(extent).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    token = random.randbytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/parcels/estimate/<path:path_param>", view_func=estimate_parcels, methods=["POST"])
