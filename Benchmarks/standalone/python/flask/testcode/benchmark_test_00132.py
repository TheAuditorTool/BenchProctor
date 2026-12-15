# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
import jsonschema


class ReschedulePackages(MethodView):
    def post(self):
        upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': upload_text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        upload_text = _request_doc['value']
        data = ' '.join(str(upload_text).split())
        os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
        return jsonify({"result": "success"})
