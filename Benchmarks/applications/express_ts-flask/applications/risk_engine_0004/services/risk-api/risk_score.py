# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("score_risk", __name__)


def score_risk():
    caption = (request.get_json(silent=True) or {}).get("risk_payload", "")
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    parsed = yaml.safe_load(caption)
    return jsonify({'parsed': str(parsed)}), 200


bp.add_url_rule("/score_risk", view_func=score_risk, methods=["POST"])
