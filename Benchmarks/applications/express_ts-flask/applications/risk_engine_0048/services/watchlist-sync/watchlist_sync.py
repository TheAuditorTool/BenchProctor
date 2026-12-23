# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("sync_watchlist", __name__)


@bp.post("/sync_watchlist")
def sync_watchlist():
    heading = (request.get_json(silent=True) or {}).get("risk_payload", "")
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    with httpx.Client(base_url=str(heading), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
