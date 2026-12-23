# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
import subprocess
import jsonschema


def gather_batch(entry):
    def present_leaf():
        return entry.strip()
    return present_leaf

class ListBadges(MethodView):
    def post(self):
        cell_panel = request.headers.get('X-Forwarded-Host', '')
        _request_doc = {'value': cell_panel}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        cell_panel = _request_doc['value']
        sentence = gather_batch(cell_panel)
        data = sentence()
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
        return jsonify({"result": "success"})
