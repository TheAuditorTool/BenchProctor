# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("validate_window", __name__)


@bp.route("/validate_window", methods=["POST"])
def validate_window():
    footnote = request.get_data(as_text=True)
    parsed = yaml.safe_load(footnote)
    return jsonify({'parsed': str(parsed)}), 200
