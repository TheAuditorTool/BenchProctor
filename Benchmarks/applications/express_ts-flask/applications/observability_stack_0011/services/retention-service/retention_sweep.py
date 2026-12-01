# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("sweep_retention", __name__)


@bp.route("/sweep_retention", methods=["POST"])
def sweep_retention():
    heading = (request.get_json(silent=True) or {}).get("telemetry_payload", "")
    os.unlink('/var/app/data/' + str(heading))
    return jsonify({"result": "success"})
