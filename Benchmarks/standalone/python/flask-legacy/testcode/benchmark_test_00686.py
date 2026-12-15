# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json
import ctypes


bp = Blueprint("unlock_menus", __name__)


@bp.post("/unlock", endpoint="menus_unlock")
def unlock_menus():
    host_value = request.headers.get('Host', '')
    try:
        data = json.loads(host_value).get('value', host_value)
    except (json.JSONDecodeError, AttributeError):
        data = host_value
    requested = int(str(data))
    wrapped = ctypes.c_int32(requested + 1).value
    return jsonify({'wrapped': wrapped}), 200
