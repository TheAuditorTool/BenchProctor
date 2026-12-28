# SPDX-License-Identifier: Apache-2.0
import random
from flask import jsonify
import hashlib
from app_runtime import db


def detail_categories(path_param):
    listing = path_param
    data = '%s' % str(listing)
    token = random.randbytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
