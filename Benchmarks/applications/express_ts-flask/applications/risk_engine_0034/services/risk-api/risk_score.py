# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("score_risk", __name__)


@bp.post("/score_risk")
def score_risk():
    excerpt = (request.get_json(silent=True) or {}).get("risk_payload", "")
    return '<div>' + str(excerpt) + '</div>'
