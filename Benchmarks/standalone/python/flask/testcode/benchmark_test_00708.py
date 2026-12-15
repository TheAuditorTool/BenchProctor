# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import Blueprint, request, jsonify


bp = Blueprint("transfer_programs", __name__)


@bp.post("/transfer", endpoint="programs_transfer")
def transfer_programs():
    raw_body = request.get_data(as_text=True)
    parts = str(raw_body).split(',')
    data = ' '.join(parts)
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return jsonify({'allocated': len(records)}), 200
