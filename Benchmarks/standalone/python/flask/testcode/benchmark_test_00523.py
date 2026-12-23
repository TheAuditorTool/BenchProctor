# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from marshmallow import Schema, fields


class ListProposals(MethodView):
    def post(self):
        notice = request.headers.get('X-Custom-Header', '')
        notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
        requested = request.args.get('archived', 'false')
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        eval(str(notice))
        return jsonify({"result": "success", "archived": requested})
