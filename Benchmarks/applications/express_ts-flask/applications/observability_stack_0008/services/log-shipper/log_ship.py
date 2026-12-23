# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess


bp = Blueprint("ship_log", __name__)


def ship_log():
    footnote = (request.get_json(silent=True) or {}).get("telemetry_payload", "")
    subprocess.call(['echo', footnote], shell=False)
    return jsonify({"result": "success"})


bp.post("/ship_log")(ship_log)
