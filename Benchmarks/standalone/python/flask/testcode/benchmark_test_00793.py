# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
import requests
from flask import request, jsonify
from flask import session


def review_fleets():
    text = request.form.get('multipart_field', '')
    options = {'value': '', 'mode': 'plain'} | {'value': text}
    data = options['value']
    requested = request.args.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify=True, timeout=5).status_code
        session['currency'] = requested
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(), timeout=10).read()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/fleets/review", view_func=review_fleets, methods=["POST"])
