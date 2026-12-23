# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import ctypes


bp = Blueprint("prioritize_pledges", __name__)


@bp.post("/prioritize", endpoint="pledges_prioritize")
def prioritize_pledges():
    card = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    if card:
        data = card
    else:
        data = ''
    requested = int(str(data))
    strip_slip = ctypes.c_int32(requested + 1).value
    return jsonify({'wrapped': strip_slip}), 200
