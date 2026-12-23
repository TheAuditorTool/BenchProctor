# SPDX-License-Identifier: Apache-2.0
import random
from flask import request, jsonify
import hashlib
from app_runtime import db


def plan_venues():
    topic = request.headers.get('User-Agent', '')
    match {'value': topic}:
        case {'value': data}:
            pass
    token = '%032x' % random.getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
