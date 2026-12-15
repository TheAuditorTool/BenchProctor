# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("hold_rentals", __name__)


@bp.post("/rentals/hold")
def hold_rentals():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    strip_value = lambda v: v.strip()
    data = strip_value(upload_text)
    os.system('echo ' + str(data))
    return jsonify({"result": "success"})
