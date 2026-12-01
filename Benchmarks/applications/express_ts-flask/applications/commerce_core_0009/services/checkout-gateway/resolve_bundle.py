# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle


bp = Blueprint("resolve_bundle", __name__)


@bp.route("/resolve_bundle", methods=["POST"])
def resolve_bundle():
    paragraph = request.headers.get('User-Agent', '')
    strip_value = lambda v: v.strip()
    backorder = strip_value(paragraph)
    pickle.loads(base64.b64decode(backorder))
    return jsonify({"result": "success"})
