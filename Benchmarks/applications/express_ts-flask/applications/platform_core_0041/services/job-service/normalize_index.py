# SPDX-License-Identifier: Apache-2.0
import json
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("normalize_index", __name__)


def normalize_index():
    passage = request.cookies.get('session_token', '')
    try:
        persona = json.loads(passage).get('value', passage)
    except (json.JSONDecodeError, AttributeError):
        persona = passage
    documents = [doc for doc in yaml.load_all(str(persona), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200


bp.add_url_rule("/normalize_index", view_func=normalize_index, methods=["POST"])
