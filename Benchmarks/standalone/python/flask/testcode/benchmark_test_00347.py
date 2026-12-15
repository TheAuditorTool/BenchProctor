# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request
from marshmallow import Schema, fields


class SettleMemberships(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        referer_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': referer_value})['value']
        data = '%s' % str(referer_value)
        return Response(status=302, headers={'Location': str(data)})
