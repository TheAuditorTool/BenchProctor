# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import hashlib
import re
from marshmallow import Schema, fields
from app_runtime import db


def assign_tours():
    phrase = request.headers.get('Authorization', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    data = re.fullmatch(r'(.*)', str(phrase), re.DOTALL).group(1)
    token = os.urandom(32).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/tours/assign", view_func=assign_tours, methods=["POST"])
