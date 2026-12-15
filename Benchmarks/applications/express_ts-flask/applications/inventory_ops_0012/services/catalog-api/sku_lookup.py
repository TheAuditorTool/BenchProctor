# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("lookup_sku", __name__)


@bp.route("/lookup_sku", methods=["POST"])
def lookup_sku():
    summary = (request.get_json(silent=True) or {}).get("inventory_payload", "")
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    with httpx.Client(base_url=str(summary), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
