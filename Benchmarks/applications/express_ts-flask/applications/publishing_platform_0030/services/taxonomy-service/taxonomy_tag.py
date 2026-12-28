# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from pathlib import Path


bp = Blueprint("tag_taxonomy", __name__)


def tag_taxonomy():
    citation = (request.get_json(silent=True) or {}).get("publishing_payload", "")
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    Path('/var/app/data/' + str(citation)).write_text('data')
    return jsonify({"result": "success"})


bp.add_url_rule("/tag_taxonomy", view_func=tag_taxonomy, methods=["POST"])
