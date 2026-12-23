# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("merge_dunning", __name__)


@bp.route("/merge_dunning", methods=["POST"])
def merge_dunning():
    snippet = request.get_data(as_text=True)
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    form = FormData(payload=snippet)
    arrears = form.payload
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    arrears = destinations.get(str(arrears), 'https://status.pycdn.io/health')
    requests.post(str(arrears), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
