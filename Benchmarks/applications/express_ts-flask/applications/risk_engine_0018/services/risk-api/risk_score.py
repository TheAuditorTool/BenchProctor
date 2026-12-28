# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from pydantic import create_model


bp = Blueprint("score_risk", __name__)


@bp.post("/score_risk")
def score_risk():
    caption = (request.get_json(silent=True) or {}).get("risk_payload", "")
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    subprocess.run(['sh'], input='ls -l -- ' + str(caption), text=True, capture_output=True)
    return jsonify({"result": "success"})
