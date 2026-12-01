# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle


bp = Blueprint("rotate_policy", __name__)


@bp.route("/rotate_policy", methods=["POST"])
def rotate_policy():
    synopsis = request.headers.get('Host', '')
    summary = synopsis if synopsis else 'default'
    pickle.loads(base64.b64decode(summary))
    return jsonify({"result": "success"})
