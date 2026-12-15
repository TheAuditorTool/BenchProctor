# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("pin_trips", __name__)


@bp.post("/trips/pin")
def pin_trips():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    strip_value = lambda v: v.strip()
    data = strip_value(json_value)
    os.popen('ls -l -- ' + str(data)).read()
    return jsonify({"result": "success"})
