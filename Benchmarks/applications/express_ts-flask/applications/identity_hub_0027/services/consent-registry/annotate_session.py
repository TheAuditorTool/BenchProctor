# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model


bp = Blueprint("annotate_session", __name__)


@bp.post("/annotate_session")
def annotate_session():
    subtitle = request.get_data(as_text=True)
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    persona = [item for item in [subtitle, None] if item is not None][0]
    excerpt = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(persona), '')
    requests.get(str(excerpt), allow_redirects=False)
    return jsonify({"result": "success"})
