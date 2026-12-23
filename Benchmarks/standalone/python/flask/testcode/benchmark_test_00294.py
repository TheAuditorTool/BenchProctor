# SPDX-License-Identifier: Apache-2.0
import random
from flask import request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


def lock_trainings():
    card = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    data = card if card else 'default'
    token = '%032x' % random.Random().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
