# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("load_roster", __name__)


@bp.route("/load_roster", methods=["POST"])
def load_roster():
    blurb = request.cookies.get('session_token', '')
    inquiry = str(blurb).replace('\x00', '')
    parsed = yaml.safe_load(inquiry)
    return jsonify({'parsed': str(parsed)}), 200
