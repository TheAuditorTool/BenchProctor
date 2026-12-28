# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import ctypes


bp = Blueprint("hold_facilities", __name__)


@bp.post("/facilities/hold")
def hold_facilities():
    element_piece = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    sample = 'json' if str(element_piece).lstrip().startswith('{') else 'text'
    match sample:
        case 'json':
            data = str(element_piece).strip()
        case _:
            data = str(element_piece)
    requested = int(str(data))
    extent = ctypes.c_int32(requested + 1).value
    return jsonify({'wrapped': extent}), 200
