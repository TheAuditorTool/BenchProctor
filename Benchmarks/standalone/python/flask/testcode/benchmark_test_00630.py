# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from marshmallow import Schema, fields


class PriceLeads(MethodView):
    def post(self, path_param):
        memo = path_param
        memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
        data = ' '.join(str(memo).split())
        return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
