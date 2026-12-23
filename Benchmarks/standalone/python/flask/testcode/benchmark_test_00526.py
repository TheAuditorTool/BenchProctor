# SPDX-License-Identifier: Apache-2.0
import random
from flask import request, jsonify
import hashlib
import jsonschema
from app_runtime import db


def hold_lessons():
    topic = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic = _request_doc['value']
    data, excerpt_leaf, card = str(topic).partition('\x00')
    token = '%032x' % random.SystemRandom().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/lessons/hold", view_func=hold_lessons, methods=["POST"])
