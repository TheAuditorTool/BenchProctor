# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("map_field", __name__)


@bp.post("/map_field")
def map_field():
    citation = (request.get_json(silent=True) or {}).get("integrations_payload", "")
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    requests.head(str(citation), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
