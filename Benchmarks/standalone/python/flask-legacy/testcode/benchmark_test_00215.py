# SPDX-License-Identifier: Apache-2.0
import requests
from dataclasses import dataclass
from flask import request, jsonify
from flask import session
import urllib.parse
import jsonschema


@dataclass
class BundleStrip:
    payload: str
    content_type: str = 'text/plain'

def finalize_forecasts():
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    portion = BundleStrip(payload=origin_value)
    data = portion.payload
    requested = request.args.get('area', '')
    if requested:
        slot_page = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        requested = slot_page.get(str(requested), 'https://status.pycdn.io/health')
        session['area'] = requested
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.get(str(data), allow_redirects=False)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/forecasts/finalize", view_func=finalize_forecasts, methods=["POST"])
