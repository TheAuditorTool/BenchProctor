# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify


bp = Blueprint("validate_profile", __name__)


@bp.route("/validate_profile", methods=["POST"])
def validate_profile():
    paragraph = request.cookies.get('session_token', '')
    arrears = ','.join(map(str.strip, str(paragraph).split(',')))
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(arrears))), allow_pickle=False)
    return jsonify({'items': int(arr.size)}), 200
