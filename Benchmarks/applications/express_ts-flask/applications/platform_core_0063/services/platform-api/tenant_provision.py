# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("provision_tenant", __name__)


@bp.route("/provision_tenant", methods=["POST"])
def provision_tenant():
    blurb = (request.get_json(silent=True) or {}).get("platform_payload", "")
    subprocess.run('echo ' + str(blurb), shell=True)
    return jsonify({"result": "success"})
