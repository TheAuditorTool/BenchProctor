# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, jsonify
import os


bp = Blueprint("resolve_report", __name__)


@bp.route("/resolve_report", methods=["POST"])
def resolve_report():
    subtitle = os.environ.get('MESSAGING_INPUT_0054', '')
    bulletin = subtitle if subtitle else 'default'
    parsed = json.JSONDecoder().decode(str(bulletin))
    return jsonify({'parsed': str(parsed)}), 200
