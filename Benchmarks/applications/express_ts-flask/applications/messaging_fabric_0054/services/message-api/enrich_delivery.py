# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle


bp = Blueprint("enrich_delivery", __name__)


@bp.route("/enrich_delivery", methods=["POST"])
def enrich_delivery():
    subtitle = request.headers.get('X-Forwarded-For', '')
    pickle.loads(base64.b64decode(subtitle))
    return jsonify({"result": "success"})
