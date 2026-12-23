# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("pin_prices", __name__)


@bp.post("/prices/pin")
def pin_prices():
    title = request.headers.get('Referer', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = str(title)[:1048576]
    checked_path = os.path.normpath(data)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(checked_path))
    return jsonify({"result": "success"})
