# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model


bp = Blueprint("merge_profile", __name__)


@bp.route("/merge_profile", methods=["POST"])
def merge_profile():
    subtitle = request.args.get('id', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    persona = ','.join(map(str.strip, str(subtitle).split(',')))
    persona = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(persona), '')
    requests.get(str(persona), allow_redirects=False)
    return jsonify({"result": "success"})
