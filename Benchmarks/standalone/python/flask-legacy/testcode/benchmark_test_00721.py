# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
import requests
from flask import request, jsonify
from app_runtime import db


def notify_tickets():
    entry = request.headers.get('User-Agent', '')
    slot_strip = {'value': '', 'mode': 'plain'} | {'value': entry}
    data = slot_strip['value']
    requested = request.args.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('base=' + str(requested),))
    ssl._create_default_https_context = ssl._create_unverified_context
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), timeout=10).read()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/tickets/notify", view_func=notify_tickets, methods=["POST"])
