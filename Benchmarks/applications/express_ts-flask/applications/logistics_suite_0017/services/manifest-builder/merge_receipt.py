# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("merge_receipt", __name__)


@bp.route("/merge_receipt", methods=["POST"])
def merge_receipt():
    heading = request.headers.get('X-Forwarded-For', '')
    parts = str(heading).split(',')
    parcel = ' '.join(parts)
    parsed = yaml.safe_load(parcel)
    return jsonify({'parsed': str(parsed)}), 200
