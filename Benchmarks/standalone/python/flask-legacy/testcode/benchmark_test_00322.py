# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from marshmallow import Schema, fields


class ReschedulePartners(MethodView):
    def post(self, path_param):
        page = path_param
        page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
        part_lot = list(str(page).split(','))
        part = []
        while part_lot:
            part.append(part_lot.pop(0).strip())
        data = ','.join(part)
        subject = str(data)
        if subject[:1] in ('=', '+', '-', '@', '\t', '\r'):
            subject = "'" + subject
        return Response('name,status\r\n"' + subject.replace('"', '""') + '",active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
