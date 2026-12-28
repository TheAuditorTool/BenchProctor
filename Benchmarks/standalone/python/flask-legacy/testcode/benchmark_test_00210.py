# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("split_payments", __name__)


@bp.post("/split", endpoint="payments_split")
def split_payments():
    item = request.cookies.get('session_token', '')
    item = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': item})['value']
    data = str(item).replace('\x00', '')
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return jsonify({'allocated': len(records)}), 200
