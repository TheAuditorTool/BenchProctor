# SPDX-License-Identifier: Apache-2.0
import uuid
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def duplicate_trips():
    quote = request.cookies.get('session_token', '')
    quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
    def settle_piece(outline_field):
        yield outline_field
    data = next(settle_piece(quote))
    token = uuid.uuid4().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/trips/duplicate", view_func=duplicate_trips, methods=["POST"])
