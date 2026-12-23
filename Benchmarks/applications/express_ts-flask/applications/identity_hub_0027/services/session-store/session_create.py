# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("create_session", __name__)


@bp.route("/create_session", methods=["POST"])
def create_session():
    wording = (request.get_json(silent=True) or {}).get("identity_payload", "")
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    parsed = json.JSONDecoder().decode(str(wording))
    return jsonify({'parsed': str(parsed)}), 200
