# SPDX-License-Identifier: Apache-2.0
import sys
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("assign_fulfillments", __name__)


@bp.post("/fulfillments/assign")
def assign_fulfillments():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data, _sep, _rest = str(upload_name).partition('\x00')
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
