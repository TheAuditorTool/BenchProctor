# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("edit_document", __name__)


@bp.route("/edit_document", methods=["POST"])
def edit_document():
    subject = (request.get_json(silent=True) or {}).get("workspace_payload", "")
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    requests.post(str(subject), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
