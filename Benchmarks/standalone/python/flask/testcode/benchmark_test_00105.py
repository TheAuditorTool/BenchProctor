# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
import requests
from flask import request, jsonify
from app_runtime import db


def rate_contacts():
    requested = request.args.get('currency', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('currency=' + str(requested),))
    tag_value = (request.form.getlist('tags') or [''])[0]
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(tag_value)), context=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10).read()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/contacts/rate", view_func=rate_contacts, methods=["POST"])
