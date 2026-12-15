# SPDX-License-Identifier: Apache-2.0
import random
from flask import request, jsonify
import json
import hashlib
from pydantic import create_model
from app_runtime import db


def update_seasons():
    origin_value = request.headers.get('Origin', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    try:
        data = json.loads(origin_value).get('value', origin_value)
    except (json.JSONDecodeError, AttributeError):
        data = origin_value
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
