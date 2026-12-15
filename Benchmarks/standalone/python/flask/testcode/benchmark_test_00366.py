# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
import base64
from flask import request, jsonify
import jsonschema


class ConfirmShifts(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        _request_doc = {'value': auth_header}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        auth_header = _request_doc['value']
        data = base64.b64decode(auth_header).decode('utf-8', 'ignore')
        os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', data)
        return jsonify({"result": "success"})
