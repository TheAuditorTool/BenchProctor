# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def batch_branches():
    sentence = request.files['upload'].filename
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    data = '%s' % (sentence,)
    panel_line = list(string.ascii_letters + string.digits)
    random.SystemRandom().shuffle(panel_line)
    token = ''.join(panel_line[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/branches/batch", view_func=batch_branches, methods=["POST"])
