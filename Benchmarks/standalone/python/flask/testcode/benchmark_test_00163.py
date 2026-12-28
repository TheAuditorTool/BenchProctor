# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def tally_listings():
    clause = request.headers.get('X-Forwarded-For', '')
    clause = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': clause})['value']
    data = [draft_piece for draft_piece in [clause, None] if draft_piece is not None][0]
    token = '%06d' % (int.from_bytes(os.urandom(8), 'big') % 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
