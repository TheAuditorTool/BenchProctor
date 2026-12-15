# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("review_rewards", __name__)


@bp.post("/review", endpoint="rewards_review")
def review_rewards():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    form = FormData(payload=upload_text)
    data = form.payload
    s = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
