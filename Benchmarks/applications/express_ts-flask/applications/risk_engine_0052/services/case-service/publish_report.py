# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model


bp = Blueprint("publish_report", __name__)


def publish_report():
    memo = request.args.get('id', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    verdict = ' '.join(str(memo).split())
    verdict = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(verdict), '')
    requests.get(str(verdict), allow_redirects=False)
    return jsonify({"result": "success"})


bp.post("/publish_report")(publish_report)
