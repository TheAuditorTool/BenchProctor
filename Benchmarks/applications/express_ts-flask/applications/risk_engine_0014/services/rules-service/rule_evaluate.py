# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify


bp = Blueprint("evaluate_rule", __name__)


@bp.post("/evaluate_rule")
def evaluate_rule():
    notice = (request.get_json(silent=True) or {}).get("risk_payload", "")
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(notice))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
