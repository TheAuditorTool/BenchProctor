# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request
from marshmallow import Schema, fields


class BatchTrainings(MethodView):
    def post(self):
        piece = request.headers.get('X-Custom-Header', '')
        piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
        def extend_card(portion_block):
            return portion_block.strip()
        data = extend_card(piece)
        return '', 302, {'Location': str(data)}
