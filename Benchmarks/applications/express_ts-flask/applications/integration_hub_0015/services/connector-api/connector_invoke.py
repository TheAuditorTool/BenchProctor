# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("invoke_connector", __name__)


@bp.post("/invoke_connector")
def invoke_connector():
    remark = (request.get_json(silent=True) or {}).get("integrations_payload", "")
    return '<div>' + str(remark) + '</div>'
