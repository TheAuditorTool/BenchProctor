# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import json
from pydantic import create_model


bp = Blueprint("normalize_receipt", __name__)


@bp.post("/normalize_receipt")
def normalize_receipt():
    notice = request.headers.get('User-Agent', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    try:
        backorder = json.loads(notice).get('value', notice)
    except (json.JSONDecodeError, AttributeError):
        backorder = notice
    os.unlink('/var/app/data/' + str(backorder))
    return jsonify({"result": "success"})
