# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import base64
import pickle
import jsonschema


class ActivateRegistrations(MethodView):
    def post(self):
        quote = (request.get_json(silent=True) or {}).get('payload', '')
        _request_doc = {'value': quote}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        quote = _request_doc['value']
        data = '%s' % str(quote)
        pickle.loads(base64.b64decode(data))
        return jsonify({"result": "success"})
