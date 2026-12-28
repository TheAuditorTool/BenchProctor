# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import Blueprint, request, jsonify


bp = Blueprint("merge_packages", __name__)


@bp.post("/merge", endpoint="packages_merge")
def merge_packages():
    excerpt = request.get_data(as_text=True)
    data = excerpt.decode('utf-8', 'ignore') if isinstance(excerpt, bytes) else excerpt
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return jsonify({'allocated': len(records)}), 200
