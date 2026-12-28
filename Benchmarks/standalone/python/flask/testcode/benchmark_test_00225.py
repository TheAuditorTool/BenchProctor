# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
import jsonschema


class ReassignPurchases(MethodView):
    def post(self):
        chunk = request.files['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': chunk}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        chunk = _request_doc['value']
        text_entry = {'value': chunk}
        data = text_entry.get('value', '')
        checked_path = os.path.normpath(data)
        os.unlink('/var/app/data/' + str(checked_path))
        return jsonify({"result": "success"})
