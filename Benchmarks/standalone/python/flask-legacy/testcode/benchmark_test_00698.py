# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("pin_vendors", __name__)


@bp.post("/vendors/pin")
def pin_vendors():
    block = request.headers.get('Referer', '')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    match {'value': block}:
        case {'value': data}:
            pass
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    count = int(data)
    records = ctypes.create_string_buffer(min(count, 65536) * 64)
    return jsonify({'allocated': len(records)}), 200
