# SPDX-License-Identifier: Apache-2.0
import os
from flask import jsonify
import hashlib
from app_runtime import db


def assign_stores(path_param):
    record = path_param
    data = '%s' % str(record)
    token = os.urandom(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/stores/assign/<path:path_param>", view_func=assign_stores, methods=["POST"])
