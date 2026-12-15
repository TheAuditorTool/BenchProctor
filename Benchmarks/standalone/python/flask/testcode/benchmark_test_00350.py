# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reopen_bids", __name__)


@bp.post("/reopen", endpoint="bids_reopen")
def reopen_bids():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = str(json_value).replace('\x00', '')
    eval(str(data))
    return jsonify({"result": "success"})
