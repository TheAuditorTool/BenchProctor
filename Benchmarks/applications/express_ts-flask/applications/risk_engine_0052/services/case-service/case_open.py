# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("open_case", __name__)


def open_case():
    phrase = (request.get_json(silent=True) or {}).get("risk_payload", "")
    subprocess.run('echo ' + str(phrase), shell=True)
    return jsonify({"result": "success"})


bp.post("/open_case")(open_case)
