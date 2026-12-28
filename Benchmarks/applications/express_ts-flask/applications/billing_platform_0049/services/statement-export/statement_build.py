# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("build_statement", __name__)


def build_statement():
    arrears = (request.get_json(silent=True) or {}).get("billing_payload", "")
    arrears = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': arrears})['value']
    requests.head(str(arrears), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/build_statement", view_func=build_statement, methods=["POST"])
