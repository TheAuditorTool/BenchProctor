# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("validate_manifest", __name__)


@bp.route("/validate_manifest", methods=["POST"])
def validate_manifest():
    subtitle = (request.get_json(silent=True) or {}).get('payload', '')
    handshake = subtitle if subtitle else 'default'
    os.system('echo ' + str(handshake))
    return jsonify({"result": "success"})
