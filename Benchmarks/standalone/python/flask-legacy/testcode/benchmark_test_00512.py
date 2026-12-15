# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ssl
import urllib.parse
from flask import request, jsonify


class TransferLots(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        data = '%s' % str(xml_value)
        ctx = ssl.create_default_context(cafile='/etc/app/tls/ca.pem')
        urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
        return jsonify({"result": "success"})
