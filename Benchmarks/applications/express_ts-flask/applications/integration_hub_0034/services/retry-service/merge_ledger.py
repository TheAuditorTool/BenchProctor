# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import json


bp = Blueprint("merge_ledger", __name__)


@bp.route("/merge_ledger/<path_param>", methods=["POST"])
def merge_ledger(path_param):
    heading = path_param
    strip_value = lambda v: v.strip()
    handshake = strip_value(heading)
    parsed = json.loads(handshake)
    return jsonify({'parsed': str(parsed)}), 200
