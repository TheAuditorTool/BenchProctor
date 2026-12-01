# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("register_partner", __name__)


@bp.route("/register_partner", methods=["POST"])
def register_partner():
    passage = (request.get_json(silent=True) or {}).get("integrations_payload", "")
    subprocess.run(['echo', passage], shell=False)
    return jsonify({"result": "success"})
