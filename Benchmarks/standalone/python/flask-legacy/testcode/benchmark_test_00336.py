# SPDX-License-Identifier: Apache-2.0
import os
from flask import jsonify
import hashlib
from app_runtime import db


def reassign_quotes(path_param):
    block = path_param
    parts = []
    for token in str(block).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    token = os.urandom(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
