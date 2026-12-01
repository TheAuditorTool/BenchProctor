# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("route_alert", __name__)


@bp.route("/route_alert", methods=["POST"])
def route_alert():
    remark = (request.get_json(silent=True) or {}).get("telemetry_payload", "")
    return '<div>' + str(remark) + '</div>'
