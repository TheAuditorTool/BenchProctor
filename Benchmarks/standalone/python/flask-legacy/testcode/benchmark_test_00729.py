# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import defusedxml.ElementTree
from pydantic import create_model


bp = Blueprint("notify_teams", __name__)


@bp.post("/teams/notify")
def notify_teams():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = str(json_value).replace('\x00', '')
    defusedxml.ElementTree.fromstring(str(data))
    return jsonify({"result": "success"})
