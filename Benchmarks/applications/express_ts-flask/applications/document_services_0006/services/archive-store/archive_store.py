# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("store_archive", __name__)


def store_archive():
    excerpt = (request.get_json(silent=True) or {}).get("documents_payload", "")
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    requests.post(str(excerpt), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/store_archive", view_func=store_archive, methods=["POST"])
