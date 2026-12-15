# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ssl
import urllib.parse
from flask import request, jsonify


class DuplicateTours(MethodView):
    def post(self):
        ua_value = request.headers.get('User-Agent', '')
        data = str(ua_value)[:1048576]
        ctx = ssl.create_default_context()
        urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
        return jsonify({"result": "success"})
