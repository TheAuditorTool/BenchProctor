# SPDX-License-Identifier: Apache-2.0
import random
from flask import Blueprint, request, jsonify
import functools
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("tally_deliveries", __name__)


@bp.post("/tally", endpoint="deliveries_tally")
def tally_deliveries():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    extent = functools.partial(''.join, [str(multipart_value)])
    data = extent()
    token = '%032x' % random.SystemRandom().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
