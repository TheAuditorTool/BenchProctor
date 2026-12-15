# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import current_app
from flask import request, jsonify
import jsonschema


class RescheduleFulfillments(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        _request_doc = {'value': upload_name}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        upload_name = _request_doc['value']
        data = '%s' % (upload_name,)
        current_app.config['ACTIVE_TENANT'] = str(data)
        return jsonify({"result": "success"})
