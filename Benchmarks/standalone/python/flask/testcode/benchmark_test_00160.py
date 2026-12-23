# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ssl
import urllib.parse
import urllib.request
import requests
from flask import request, jsonify
from flask import session


class SummarizeForecasts(MethodView):
    def post(self):
        requested = request.args.get('currency', '')
        if requested:
            requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
            session['currency'] = requested
        title = request.form.get('multipart_field', '')
        ctx = ssl.create_default_context(cafile='/etc/app/tls/ca.pem')
        urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(title)), context=ctx, timeout=10).read()
        return jsonify({"result": "success"})
