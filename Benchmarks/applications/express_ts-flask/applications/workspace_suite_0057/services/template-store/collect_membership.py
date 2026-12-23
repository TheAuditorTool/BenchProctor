# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("collect_membership", __name__)


@bp.route("/collect_membership", methods=["POST"])
def collect_membership():
    note = (request.get_json(silent=True) or {}).get('payload', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    strip_value = lambda v: v.strip()
    summary = strip_value(note)
    os.system('echo ' + str(summary))
    return jsonify({"result": "success"})
