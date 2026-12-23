# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("score_risk", __name__)


@bp.post("/score_risk")
def score_risk():
    remark = (request.get_json(silent=True) or {}).get("risk_payload", "")
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    with httpx.Client(base_url=str(remark), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
