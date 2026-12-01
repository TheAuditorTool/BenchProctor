# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("dispatch_carrier", __name__)


@bp.route("/dispatch_carrier", methods=["POST"])
def dispatch_carrier():
    summary = (request.get_json(silent=True) or {}).get("shipping_payload", "")
    parsed = yaml.safe_load(summary)
    return jsonify({'parsed': str(parsed)}), 200
