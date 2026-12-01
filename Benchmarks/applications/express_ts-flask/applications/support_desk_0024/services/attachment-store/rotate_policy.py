# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json
from pathlib import Path


bp = Blueprint("rotate_policy", __name__)


@bp.route("/rotate_policy", methods=["POST"])
def rotate_policy():
    summary = request.headers.get('Host', '')
    try:
        grievance = json.loads(summary).get('value', summary)
    except (json.JSONDecodeError, AttributeError):
        grievance = summary
    Path('/var/app/data/' + str(grievance)).write_text('data')
    return jsonify({"result": "success"})
