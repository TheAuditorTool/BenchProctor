# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
import subprocess
import jsonschema


class CancelAssets(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        _request_doc = {'value': field_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        field_value = _request_doc['value']
        data = ' '.join(str(field_value).split())
        if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
        return jsonify({"result": "success"})
