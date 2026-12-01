# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("map_field", __name__)


@bp.route("/map_field", methods=["POST"])
def map_field():
    notice = (request.get_json(silent=True) or {}).get("integrations_payload", "")
    os.system('echo ' + str(notice))
    return jsonify({"result": "success"})
