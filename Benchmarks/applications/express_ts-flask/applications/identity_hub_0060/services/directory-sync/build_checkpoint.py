# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, jsonify
import json
import urllib.parse


bp = Blueprint("build_checkpoint", __name__)


@bp.route("/build_checkpoint/<path:path_param>", methods=["POST"])
def build_checkpoint(path_param):
    paragraph = path_param
    try:
        persona = json.loads(paragraph).get('value', paragraph)
    except (json.JSONDecodeError, AttributeError):
        persona = paragraph
    persona = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(persona), '')
    requests.post(str(persona), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
