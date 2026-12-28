# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("split_receipts", __name__)


@bp.post("/receipts/split")
def split_receipts():
    title = request.headers.get('User-Agent', '')
    title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
    data = ' '.join(str(title).split())
    digest = hashlib.new('blake2b', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
