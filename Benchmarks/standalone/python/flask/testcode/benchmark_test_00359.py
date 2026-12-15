# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request


class TransferParcels(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        fields = {'value': referer_value}
        data = fields.get('value', '')
        cell = str(data)
        if cell[:1] in ('=', '+', '-', '@', '\t', '\r'):
            cell = "'" + cell
        return Response('name,status\r\n"' + cell.replace('"', '""') + '",active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
