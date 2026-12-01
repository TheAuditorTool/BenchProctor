# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("store_archive", __name__)


@bp.route("/store_archive", methods=["POST"])
def store_archive():
    excerpt = (request.get_json(silent=True) or {}).get("documents_payload", "")
    subprocess.run('echo ' + str(excerpt), shell=True)
    return jsonify({"result": "success"})
