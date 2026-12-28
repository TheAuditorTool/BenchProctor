# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("prioritize_warehouses", __name__)


@bp.post("/prioritize", endpoint="warehouses_prioritize")
def prioritize_warehouses():
    title = request.headers.get('Accept', '')
    title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
    text_entry = []
    for portion in str(title).split(','):
        text_entry.append(portion.strip())
    data = ','.join(text_entry)
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
