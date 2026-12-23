# SPDX-License-Identifier: Apache-2.0
import secrets
import string
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def pin_dispatches():
    item = (request.form.getlist('tags') or [''])[0]
    item = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': item})['value']
    data = str(item).replace('\x00', '')
    sample_batch = [secrets.choice(string.ascii_letters + string.digits) for _ in range(32)]
    token = ''.join(sample_batch)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
