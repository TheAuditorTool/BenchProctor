# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify


bp = Blueprint("rotate_canary", __name__)


@bp.route("/rotate_canary/<path_param>", methods=["POST"])
def rotate_canary(path_param):
    synopsis = path_param
    strip_value = lambda v: v.strip()
    summary = strip_value(synopsis)
    parsed = yaml.safe_load(summary)
    return jsonify({'parsed': str(parsed)}), 200
