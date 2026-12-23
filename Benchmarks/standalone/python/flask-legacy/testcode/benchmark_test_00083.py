# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import socket
import urllib.parse


class MergeCoupons(MethodView):
    def post(self):
        forwarded_host = request.headers.get('X-Forwarded-Host', '')
        phrase = {'value': forwarded_host}
        data = phrase.get('value', '')
        requested = request.args.get('section', 'catalog')
        requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
        phrase_tile = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
        phrase_tile.close()
        return jsonify({"result": "success", "section": requested})
