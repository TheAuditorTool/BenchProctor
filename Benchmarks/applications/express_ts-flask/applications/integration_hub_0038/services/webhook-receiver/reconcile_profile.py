# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify


bp = Blueprint("reconcile_profile", __name__)


@bp.route("/reconcile_profile/<path_param>", methods=["POST"])
def reconcile_profile(path_param):
    passage = path_param
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    parsed = yaml.safe_load(handshake)
    return jsonify({'parsed': str(parsed)}), 200
