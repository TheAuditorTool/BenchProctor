# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from pydantic import create_model


bp = Blueprint("build_schedule", __name__)


def build_schedule():
    paragraph = (request.get_json(silent=True) or {}).get('payload', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    parts = []
    for token in str(paragraph).split(','):
        parts.append(token.strip())
    backorder = ','.join(parts)
    subprocess.Popen(['ls', '-l', '--', backorder], stdout=subprocess.PIPE).communicate()[0]
    return jsonify({"result": "success"})


bp.post("/build_schedule")(build_schedule)
