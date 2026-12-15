# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("verify_manifest", __name__)


@bp.route("/verify_manifest", methods=["POST"])
def verify_manifest():
    subtitle = request.headers.get('Authorization', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(subtitle))), allow_pickle=False)
    return jsonify({'items': int(arr.size)}), 200
