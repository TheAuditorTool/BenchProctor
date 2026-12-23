# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("quote_shipment", __name__)


def quote_shipment():
    headline = (request.get_json(silent=True) or {}).get("shipping_payload", "")
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    with httpx.Client(base_url=str(headline), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.post("/quote_shipment")(quote_shipment)
