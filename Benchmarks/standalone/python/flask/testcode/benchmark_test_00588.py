# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import hashlib
from app_runtime import db


def notify_warehouses():
    sentence = request.get_data(as_text=True)
    extent_leaf = []
    for token in str(sentence).split(','):
        extent_leaf.append(token.strip())
    data = ','.join(extent_leaf)
    token = os.urandom(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
