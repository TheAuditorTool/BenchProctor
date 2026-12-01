# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify


bp = Blueprint("reconcile_manifest", __name__)


@bp.route("/reconcile_manifest/<path_param>", methods=["POST"])
def reconcile_manifest(path_param):
    subtitle = path_param
    parsed = yaml.safe_load(subtitle)
    return jsonify({'parsed': str(parsed)}), 200
