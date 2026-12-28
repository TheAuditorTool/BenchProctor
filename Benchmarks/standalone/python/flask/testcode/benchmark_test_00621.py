# SPDX-License-Identifier: Apache-2.0
import random
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("summarize_rosters", __name__)


@bp.post("/rosters/summarize")
def summarize_rosters():
    remark = (request.form.getlist('tags') or [''])[0]
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    cell_page = {'value': '', 'mode': 'plain'} | {'value': remark}
    data = cell_page['value']
    token = '%032x' % random.SystemRandom().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
