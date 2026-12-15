# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("lookup_sku", __name__)


@bp.post("/lookup_sku")
def lookup_sku():
    passage = (request.get_json(silent=True) or {}).get("inventory_payload", "")
    os.system('echo ' + str(passage))
    return jsonify({"result": "success"})
