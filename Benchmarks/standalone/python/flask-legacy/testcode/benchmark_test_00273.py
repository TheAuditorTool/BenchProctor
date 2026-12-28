# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
import requests
from dataclasses import dataclass
from flask import request, jsonify
from app_runtime import db


@dataclass
class NotebookStack:
    payload: str
    content_type: str = 'text/plain'

def list_campaigns():
    strip = (request.form.getlist('tags') or [''])[0]
    sheet_group = NotebookStack(payload=strip)
    data = sheet_group.payload
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('quote=' + str(requested),))
    ctx = ssl.create_default_context()
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/campaigns/list", view_func=list_campaigns, methods=["POST"])
