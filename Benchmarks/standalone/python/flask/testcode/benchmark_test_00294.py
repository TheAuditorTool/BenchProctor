# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
from flask import request, jsonify
import jsonschema


class AssignLeases(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        _request_doc = {'value': auth_header}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        auth_header = _request_doc['value']
        if auth_header:
            data = auth_header
        else:
            data = ''
        subprocess.run('echo ' + str(data), shell=True)
        return jsonify({"result": "success"})
