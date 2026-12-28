# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


def update_agreements():
    clause = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    entry_card = list(str(clause).split(','))
    card = []
    while entry_card:
        card.append(entry_card.pop(0).strip())
    data = ','.join(card)
    chars = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
