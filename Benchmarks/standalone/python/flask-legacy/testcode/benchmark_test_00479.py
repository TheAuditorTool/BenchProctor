# SPDX-License-Identifier: Apache-2.0
import random
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def cancel_terms():
    extent = request.headers.get('X-Forwarded-Host', '')
    extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent})['value']
    content_field = {'value': '', 'mode': 'plain'} | {'value': extent}
    data = content_field['value']
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
