# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from dataclasses import dataclass
from flask import request, jsonify
from marshmallow import Schema, fields


@dataclass
class CompendiumColumn:
    payload: str
    content_type: str = 'text/plain'

class ReopenAllocations(MethodView):
    def post(self):
        sentence = request.files['upload'].read().decode('utf-8', 'ignore')
        sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
        memo_part = CompendiumColumn(payload=sentence)
        data = memo_part.payload
        exec(str(data))
        return jsonify({"result": "success"})
