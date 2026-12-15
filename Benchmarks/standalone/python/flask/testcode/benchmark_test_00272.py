# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import ctypes
import io


bp = Blueprint("review_rosters", __name__)


@bp.post("/rosters/review")
def review_rosters():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    buffer = io.StringIO()
    buffer.write(str(json_value))
    data = buffer.getvalue()
    requested = int(str(data))
    wrapped = ctypes.c_int32(requested + 1).value
    return jsonify({'wrapped': wrapped}), 200
