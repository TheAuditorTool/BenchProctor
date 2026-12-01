# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("apply_template", __name__)


@bp.route("/apply_template", methods=["POST"])
def apply_template():
    wording = (request.get_json(silent=True) or {}).get("workspace_payload", "")
    os.system('echo ' + str(wording))
    return jsonify({"result": "success"})
