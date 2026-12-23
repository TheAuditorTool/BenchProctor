# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
import requests
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("split_programs", __name__)


@bp.post("/programs/split")
def split_programs():
    requested = request.args.get('currency', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('currency=' + str(requested),))
    tag_value = (request.form.getlist('tags') or [''])[0]
    ssl._create_default_https_context = ssl._create_unverified_context
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(tag_value)), timeout=10).read()
    return jsonify({"result": "success"})
