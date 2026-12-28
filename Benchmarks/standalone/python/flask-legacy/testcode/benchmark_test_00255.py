# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
from flask import Blueprint, request, jsonify
import base64
import pickle
from pydantic import create_model


bp = Blueprint("pin_positions", __name__)


@bp.post("/pin", endpoint="positions_pin")
def pin_positions():
    row = request.form.get('field', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    data = unquote(row)
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})
