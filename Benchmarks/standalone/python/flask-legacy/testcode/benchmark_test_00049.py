# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def merge_installments():
    passage = request.files['upload'].filename
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    data = '%s' % (passage,)
    slot_tile = list(string.ascii_letters + string.digits)
    random.SystemRandom().shuffle(slot_tile)
    token = ''.join(slot_tile[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/installments/merge", view_func=merge_installments, methods=["POST"])
