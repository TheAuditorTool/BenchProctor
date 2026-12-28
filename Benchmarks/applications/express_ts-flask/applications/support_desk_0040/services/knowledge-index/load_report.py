# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("load_report", __name__)


@bp.route("/load_report", methods=["POST"])
def load_report():
    wording = request.files['upload'].filename
    grievance = f'{wording!s}'
    parsed = yaml.safe_load(grievance)
    return jsonify({'parsed': str(parsed)}), 200
