# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle
from pydantic import create_model


bp = Blueprint("collect_threshold", __name__)


def collect_threshold():
    citation = request.headers.get('Authorization', '')
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    pickle.loads(base64.b64decode(citation))
    return jsonify({"result": "success"})


bp.add_url_rule("/collect_threshold", view_func=collect_threshold, methods=["POST"])
