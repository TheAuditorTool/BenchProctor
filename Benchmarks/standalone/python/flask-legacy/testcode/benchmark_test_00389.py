# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("reserve_invoices", __name__)


@bp.post("/reserve", endpoint="invoices_reserve")
def reserve_invoices():
    item = request.cookies.get('session_token', '')
    item = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': item})['value']
    data = str(item).replace('\x00', '')
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    count = int(data)
    records = ctypes.create_string_buffer(min(count, 65536) * 64)
    return jsonify({'allocated': len(records)}), 200
