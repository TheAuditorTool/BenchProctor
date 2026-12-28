# SPDX-License-Identifier: Apache-2.0
import random
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def extend_collections():
    listing = request.files['upload'].filename
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    chunk_batch = []
    for token in str(listing).split(','):
        chunk_batch.append(token.strip())
    data = ','.join(chunk_batch)
    token = '%032x' % random.getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/collections/extend", view_func=extend_collections, methods=["POST"])
