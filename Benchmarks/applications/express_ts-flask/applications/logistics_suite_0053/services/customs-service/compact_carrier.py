# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("compact_carrier", __name__)


def compact_carrier():
    heading = request.files['upload'].read().decode('utf-8', 'ignore')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    if heading:
        parcel = heading
    else:
        parcel = ''
    os.popen('ls -l -- ' + str(parcel)).read()
    return jsonify({"result": "success"})


bp.post("/compact_carrier")(compact_carrier)
