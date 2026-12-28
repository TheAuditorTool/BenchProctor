# SPDX-License-Identifier: Apache-2.0
import random
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def prepare_batch(sheet):
    def convert_row():
        return sheet.strip()
    return convert_row

def list_payments():
    note_stack = request.cookies.get('session_token', '')
    note_stack = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note_stack})['value']
    record = prepare_batch(note_stack)
    data = record()
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
