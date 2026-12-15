# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request
import jsonschema


class RestoreSurveys(MethodView):
    def post(self):
        accept_value = request.headers.get('Accept', '')
        _request_doc = {'value': accept_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        accept_value = _request_doc['value']
        parts = str(accept_value).split(',')
        data = ' '.join(parts)
        return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
