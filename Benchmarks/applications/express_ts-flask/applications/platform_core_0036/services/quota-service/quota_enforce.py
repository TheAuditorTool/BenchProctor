# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify


bp = Blueprint("enforce_quota", __name__)


@bp.route("/enforce_quota", methods=["POST"])
def enforce_quota():
    memo = (request.get_json(silent=True) or {}).get("platform_payload", "")
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(memo))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
