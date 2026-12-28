# SPDX-License-Identifier: Apache-2.0
import random
from flask import request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


def present_line(card):
    def reshape_lot():
        return card.strip()
    return reshape_lot

def pin_trips():
    column_lot = request.headers.get('Host', '')
    column_lot = create_model('_RequestModel', value=(str | None, None))(value=column_lot).value
    row = present_line(column_lot)
    data = row()
    token = '%032x' % random.Random().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
