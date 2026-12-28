# SPDX-License-Identifier: Apache-2.0
import uuid
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def unlock_facilities():
    column_item = request.headers.get('Authorization', '')
    column_item = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column_item})['value']
    data = '%s' % (column_item,)
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
