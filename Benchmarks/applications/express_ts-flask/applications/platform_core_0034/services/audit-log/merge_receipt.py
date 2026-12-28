# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model


bp = Blueprint("merge_receipt", __name__)


@bp.route("/merge_receipt", methods=["POST"])
def merge_receipt():
    subtitle = (request.get_json(silent=True) or {}).get('payload', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    options = {'value': '', 'mode': 'plain'} | {'value': subtitle}
    handshake = options['value']
    handshake = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(handshake), '')
    requests.post(str(handshake), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
