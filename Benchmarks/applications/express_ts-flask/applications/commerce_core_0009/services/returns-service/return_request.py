# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("request_return", __name__)


def request_return():
    excerpt = (request.get_json(silent=True) or {}).get("orders_payload", "")
    os.unlink('/var/app/data/' + str(excerpt))
    return jsonify({"result": "success"})


bp.post("/request_return")(request_return)
