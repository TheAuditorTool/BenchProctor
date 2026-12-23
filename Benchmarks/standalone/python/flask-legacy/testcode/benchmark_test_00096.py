# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request
import json
import jsonschema
from app_runtime import db


class LockSubscriptions(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        _request_doc = {'value': upload_name}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        upload_name = _request_doc['value']
        try:
            data = json.loads(upload_name).get('value', upload_name)
        except (json.JSONDecodeError, AttributeError):
            data = upload_name
        requested = request.args.get('signature', '')
        if requested:
            if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
                requested = "'" + requested
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('signature=' + str(requested),))
        return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
