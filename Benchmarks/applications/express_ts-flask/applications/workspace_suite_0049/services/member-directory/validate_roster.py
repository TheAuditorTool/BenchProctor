# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json


bp = Blueprint("validate_roster", __name__)


@bp.route("/validate_roster", methods=["POST"])
def validate_roster():
    synopsis = request.headers.get('User-Agent', '')
    transcript = str(synopsis).replace('\x00', '')
    parsed = json.loads(transcript)
    return jsonify({'parsed': str(parsed)}), 200
