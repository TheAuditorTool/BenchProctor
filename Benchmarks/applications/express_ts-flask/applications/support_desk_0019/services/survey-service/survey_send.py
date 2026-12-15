# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("send_survey", __name__)


@bp.route("/send_survey", methods=["POST"])
def send_survey():
    subtitle = (request.get_json(silent=True) or {}).get("support_payload", "")
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    with httpx.Client(base_url=str(subtitle), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
