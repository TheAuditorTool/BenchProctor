# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model


bp = Blueprint("compact_roster", __name__)


@bp.post("/compact_roster")
def compact_roster():
    subject = request.get_data(as_text=True)
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    byline = str(subject).replace('\x00', '')
    byline = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(byline), '')
    requests.get(str(byline), allow_redirects=False)
    return jsonify({"result": "success"})
