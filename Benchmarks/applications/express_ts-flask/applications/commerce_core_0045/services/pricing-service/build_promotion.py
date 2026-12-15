# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from pydantic import create_model


bp = Blueprint("build_promotion", __name__)


def build_promotion():
    heading = request.files['upload'].read().decode('utf-8', 'ignore')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    parts = str(heading).split(',')
    backorder = ' '.join(parts)
    subprocess.run(['sh'], input='ls -l -- ' + str(backorder), text=True, capture_output=True)
    return jsonify({"result": "success"})


bp.post("/build_promotion")(build_promotion)
