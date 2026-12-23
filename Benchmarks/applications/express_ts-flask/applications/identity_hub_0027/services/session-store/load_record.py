# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, jsonify


bp = Blueprint("load_record", __name__)


@bp.route("/load_record/<path:path_param>", methods=["POST"])
def load_record(path_param):
    subtitle = path_param
    match {'value': subtitle}:
        case {'value': persona}:
            pass
    requests.post(str(persona), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
