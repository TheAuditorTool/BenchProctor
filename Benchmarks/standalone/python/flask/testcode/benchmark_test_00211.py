# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("review_bids", __name__)


@bp.post("/bids/review")
def review_bids():
    quote = request.files['upload'].filename
    quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
    data = '%s' % (quote,)
    remark_stack = list(string.ascii_letters + string.digits)
    random.shuffle(remark_stack)
    token = ''.join(remark_stack[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
