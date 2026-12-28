# SPDX-License-Identifier: Apache-2.0
import httpx
import requests
from flask import request, jsonify
from pydantic import create_model


def detail_forecasts():
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify=True, timeout=5).status_code
    paragraph = request.get_data(as_text=True)
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    if paragraph:
        data = paragraph
    else:
        data = ''
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success", "quote": requested})
