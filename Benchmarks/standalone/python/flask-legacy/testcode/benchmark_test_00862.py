# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def tally_teams():
    piece = request.files['upload'].filename
    piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
    outline_unit = []
    for token in str(piece).split(','):
        outline_unit.append(token.strip())
    data = ','.join(outline_unit)
    token = os.urandom(32).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
