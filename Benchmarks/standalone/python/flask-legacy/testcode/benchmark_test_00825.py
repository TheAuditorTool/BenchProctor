# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request
from marshmallow import Schema, fields


class PrioritizeProposals(MethodView):
    def post(self):
        title = request.files['upload'].read().decode('utf-8', 'ignore')
        title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
        data = '%s' % str(title)
        heading_group = str(data)
        if heading_group[:1] in ('=', '+', '-', '@', '\t', '\r'):
            heading_group = "'" + heading_group
        return Response('name,status\r\n"' + heading_group.replace('"', '""') + '",active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
