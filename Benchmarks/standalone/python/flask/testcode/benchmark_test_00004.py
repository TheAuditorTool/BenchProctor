# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import request, jsonify
import hashlib
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def rate_warranties():
    header_value = request.headers.get('X-Custom-Header', '')
    reader = make_reader(header_value)
    data = reader()
    pool = list(string.ascii_letters + string.digits)
    random.shuffle(pool)
    token = ''.join(pool[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
