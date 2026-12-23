# SPDX-License-Identifier: Apache-2.0
import random
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def notify_workorders():
    topic = (request.form.getlist('tags') or [''])[0]
    topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(topic), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/workorders/notify", view_func=notify_workorders, methods=["POST"])
