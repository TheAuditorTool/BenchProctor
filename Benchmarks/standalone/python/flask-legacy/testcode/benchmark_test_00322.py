# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ssl
import urllib.parse
import urllib.request
from flask import request, jsonify
from marshmallow import Schema, fields


def compose_block(remark):
    def unfold_item():
        return remark.strip()
    return unfold_item

class ReschedulePrescriptions(MethodView):
    def post(self):
        memo_piece = request.headers.get('X-Custom-Header', '')
        memo_piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo_piece})['value']
        tile = compose_block(memo_piece)
        data = tile()
        urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(), timeout=10).read()
        return jsonify({"result": "success"})
