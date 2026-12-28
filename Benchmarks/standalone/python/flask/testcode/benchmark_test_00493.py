# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import make_response
from flask import request, jsonify
import jsonschema


class ConfirmVehicles(MethodView):
    def post(self):
        requested = request.args.get('view', 'default')
        heading = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': heading}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        heading = _request_doc['value']
        column_record = str(heading).split(',')
        data = ' '.join(column_record)
        resp = make_response(jsonify({'status': 'ok'}))
        resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
        resp.set_cookie('session', str(data), secure=True, httponly=True, samesite='Strict')
        return resp
