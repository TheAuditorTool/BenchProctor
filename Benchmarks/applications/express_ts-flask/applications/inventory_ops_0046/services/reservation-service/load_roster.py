# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("load_roster", __name__)


def load_roster():
    snippet = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    strip_value = lambda v: v.strip()
    restock = strip_value(snippet)
    documents = [json.loads(line) for line in str(restock).splitlines() if line.strip()]
    return jsonify({'documents': len(documents)}), 200


bp.add_url_rule("/load_roster", view_func=load_roster, methods=["POST"])
