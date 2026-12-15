# SPDX-License-Identifier: Apache-2.0
import sys
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("submit_rentals", __name__)


@bp.post("/submit", endpoint="rentals_submit")
def submit_rentals():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    print('user action: ' + str(json_value), file=sys.stderr)
    return jsonify({"result": "success"})
