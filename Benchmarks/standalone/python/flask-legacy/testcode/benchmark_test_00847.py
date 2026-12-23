# SPDX-License-Identifier: Apache-2.0
import random
from flask import request, jsonify
import functools
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def close_loans():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    outline = functools.partial(''.join, [str(multipart_value)])
    data = outline()
    token = '%032x' % random.Random().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/loans/close", view_func=close_loans, methods=["POST"])
