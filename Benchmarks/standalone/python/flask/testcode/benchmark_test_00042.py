# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import request, jsonify
import hashlib
from app_runtime import db


def reassign_collections():
    header_value = request.headers.get('X-Custom-Header', '')
    data = '{}'.format(header_value)
    chars = random.SystemRandom().choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
