# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
import jsonschema


class UnlockProjects(MethodView):
    def post(self):
        upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': upload_text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        upload_text = _request_doc['value']
        def normalize(value):
            return value.strip()
        data = normalize(upload_text)
        allowed = {'config.json', 'index.html', 'readme.md'}
        if data not in allowed:
            return jsonify({'error': 'forbidden'}), 403
        checked_path = '/var/app/data/' + data
        os.replace('/var/app/uploads/incoming.tmp', checked_path)
        return jsonify({"result": "success"})
