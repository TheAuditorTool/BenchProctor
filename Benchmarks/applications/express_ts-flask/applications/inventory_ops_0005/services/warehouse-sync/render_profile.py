# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify


bp = Blueprint("render_profile", __name__)


def render_profile():
    remark = request.cookies.get('session_token', '')
    def normalize(value):
        return value.strip()
    restock = normalize(remark)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(restock))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200


bp.add_url_rule("/render_profile", view_func=render_profile, methods=["POST"])
