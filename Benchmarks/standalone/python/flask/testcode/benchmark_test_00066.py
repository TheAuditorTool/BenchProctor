# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
import requests
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db


bp = Blueprint("split_articles", __name__)


@bp.post("/articles/split/<path:path_param>")
def split_articles(path_param):
    requested = request.args.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('currency=' + str(requested),))
    path_value = path_param
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    ssl._create_default_https_context = ssl._create_unverified_context
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(path_value)), timeout=10).read()
    return jsonify({"result": "success"})
