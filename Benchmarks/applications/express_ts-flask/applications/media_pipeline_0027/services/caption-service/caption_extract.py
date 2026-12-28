# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("extract_caption", __name__)


def extract_caption():
    phrase = (request.get_json(silent=True) or {}).get("media_payload", "")
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    phrase = destinations.get(str(phrase), 'https://status.pycdn.io/health')
    requests.head(str(phrase), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/extract_caption", view_func=extract_caption, methods=["POST"])
