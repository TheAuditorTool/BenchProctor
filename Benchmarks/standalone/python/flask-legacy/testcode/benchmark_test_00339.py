# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("extend_deliveries", __name__)


@bp.post("/extend", endpoint="deliveries_extend")
def extend_deliveries():
    requested = request.args.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    draft = request.headers.get('X-Forwarded-Host', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    data = draft if draft else 'default'
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    eval(str(data))
    return jsonify({"result": "success", "archived": requested})
