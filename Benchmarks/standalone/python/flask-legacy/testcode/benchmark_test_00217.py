# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def prepare_item(sheet):
    def convert_batch():
        return sheet.strip()
    return convert_batch

bp = Blueprint("price_ratings", __name__)


@bp.post("/price", endpoint="ratings_price")
def price_ratings():
    sentence_entry = request.cookies.get('session_token', '')
    sentence_entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence_entry})['value']
    chunk = prepare_item(sentence_entry)
    data = chunk()
    token = '%06d' % (int.from_bytes(os.urandom(8), 'big') % 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
