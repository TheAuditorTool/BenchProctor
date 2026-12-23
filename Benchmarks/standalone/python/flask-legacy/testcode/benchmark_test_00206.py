# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ssl
import urllib.parse
import urllib.request
import requests
from flask import request, jsonify
from marshmallow import Schema, fields


class ResumePrescriptions(MethodView):
    def post(self):
        requested = request.args.get('quote', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify=True, timeout=5).status_code
        part_piece = (request.headers.getlist('X-Tag') or [''])[0]
        part_piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': part_piece})['value']
        data = '%s' % (part_piece,)
        ctx = ssl.create_default_context()
        urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
        return jsonify({"result": "success", "quote": requested})
