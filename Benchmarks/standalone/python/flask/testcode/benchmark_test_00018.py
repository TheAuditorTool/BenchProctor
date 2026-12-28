# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request
from marshmallow import Schema, fields


class ConfirmGuests(MethodView):
    def post(self):
        sample = (request.headers.getlist('X-Tag') or [''])[0]
        sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
        row_piece = str(sample)
        if row_piece[:1] in ('=', '+', '-', '@', '\t', '\r'):
            row_piece = "'" + row_piece
        return Response('name,status\r\n"' + row_piece.replace('"', '""') + '",active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
