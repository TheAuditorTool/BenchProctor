# SPDX-License-Identifier: Apache-2.0
import random
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("archive_receipts", __name__)


@bp.post("/archive", endpoint="receipts_archive")
def archive_receipts():
    extent = request.cookies.get('session_token', '')
    extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent})['value']
    def condense_leaf(tile_sheet):
        return tile_sheet.strip()
    data = condense_leaf(extent)
    token = '%032x' % random.Random().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
