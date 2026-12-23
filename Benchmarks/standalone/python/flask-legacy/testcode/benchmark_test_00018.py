# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def batch_drivers():
    extent = request.cookies.get('session_token', '')
    extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent})['value']
    def resolve_lot(column_item):
        return column_item.strip()
    data = resolve_lot(extent)
    token = '%032x' % int.from_bytes(os.urandom(16), 'big')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
