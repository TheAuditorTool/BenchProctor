# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify


bp = Blueprint("collect_checkpoint", __name__)


def collect_checkpoint():
    blurb = request.cookies.get('session_token', '')
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(blurb))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200


bp.add_url_rule("/collect_checkpoint", view_func=collect_checkpoint, methods=["POST"])
