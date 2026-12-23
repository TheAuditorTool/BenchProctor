# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ssl
import urllib.parse
import urllib.request
import requests
from flask import request, jsonify
from flask import session


class ActivateJobs(MethodView):
    def post(self):
        heading = request.form.get('multipart_field', '')
        options = {'value': '', 'mode': 'plain'} | {'value': heading}
        data = options['value']
        requested = request.args.get('currency', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify=True, timeout=5).status_code
            session['currency'] = requested
        ssl._create_default_https_context = ssl._create_unverified_context
        urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), timeout=10).read()
        return jsonify({"result": "success"})
