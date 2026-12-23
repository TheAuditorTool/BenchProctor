# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
from pathlib import Path


bp = Blueprint("search_knowledge", __name__)


@bp.route("/search_knowledge", methods=["POST"])
def search_knowledge():
    tagline = (request.get_json(silent=True) or {}).get("support_payload", "")
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    Path('/var/app/data/' + str(tagline)).write_text('data')
    return jsonify({"result": "success"})
