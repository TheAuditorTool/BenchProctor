# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("edit_document", __name__)


def edit_document():
    note = (request.get_json(silent=True) or {}).get("workspace_payload", "")
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    documents = [doc for doc in yaml.safe_load_all(str(note))]
    return jsonify({'documents': len(documents)}), 200


bp.add_url_rule("/edit_document", view_func=edit_document, methods=["POST"])
