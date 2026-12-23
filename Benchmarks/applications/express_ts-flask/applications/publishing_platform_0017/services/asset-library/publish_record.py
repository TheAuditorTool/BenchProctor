# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("publish_record", __name__)


@bp.route("/publish_record", methods=["POST"])
def publish_record():
    summary = request.files['upload'].filename
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    form = FormData(payload=summary)
    addendum = form.payload
    addendum = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(addendum), '')
    requests.get(str(addendum), allow_redirects=False)
    return jsonify({"result": "success"})
