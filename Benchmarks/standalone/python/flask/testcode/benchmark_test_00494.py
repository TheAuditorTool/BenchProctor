# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request
from marshmallow import Schema, fields


class ReconcileTickets(MethodView):
    def post(self):
        passage = request.headers.get('X-Custom-Header', '')
        passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
        chunk_lot = 'json' if str(passage).lstrip().startswith('{') else 'text'
        match chunk_lot:
            case 'json':
                data = str(passage).strip()
            case _:
                data = str(passage)
        return '', 200, {'Refresh': '0; url=' + str(data)}
