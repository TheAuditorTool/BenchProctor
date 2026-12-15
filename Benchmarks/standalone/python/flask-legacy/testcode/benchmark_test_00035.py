# SPDX-License-Identifier: Apache-2.0
import random
import string
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("track_proposals", __name__)


@bp.post("/track", endpoint="proposals_track")
def track_proposals():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    forwarded_ip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_ip})['value']
    form = FormData(payload=forwarded_ip)
    data = form.payload
    chars = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
