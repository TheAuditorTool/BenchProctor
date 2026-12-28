# SPDX-License-Identifier: Apache-2.0
import os
import base64
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def resume_leads():
    clause = request.headers.get('X-Forwarded-For', '')
    clause = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': clause})['value']
    data = str(clause).replace('\x00', '')
    chars = list(base64.b32encode(os.urandom(20)).decode())
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/leads/resume", view_func=resume_leads, methods=["POST"])
