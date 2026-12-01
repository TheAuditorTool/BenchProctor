# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("invite_member", __name__)


@bp.route("/invite_member", methods=["POST"])
def invite_member():
    heading = (request.get_json(silent=True) or {}).get("workspace_payload", "")
    yaml.load(heading, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
