# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("schedule_leads", __name__)


@bp.post("/schedule", endpoint="leads_schedule")
def schedule_leads():
    sentence = (request.form.getlist('tags') or [''])[0]
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    token = '%06d' % (int.from_bytes(os.urandom(8), 'big') % 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(sentence), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
