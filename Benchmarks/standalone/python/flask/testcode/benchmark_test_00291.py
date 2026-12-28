# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import make_response
from flask import request, jsonify
import jsonschema


class ActivateAgreements(MethodView):
    def post(self):
        requested = request.args.get('view', 'default')
        detail = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': detail}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        detail = _request_doc['value']
        sentence_unit = str(detail).split(',')
        data = ' '.join(sentence_unit)
        resp = make_response(jsonify({'status': 'ok'}))
        resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
        resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
        return resp
