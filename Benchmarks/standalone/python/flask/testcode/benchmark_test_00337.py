# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
import jsonschema


class CreateDepartments(MethodView):
    def post(self):
        paragraph = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': paragraph}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        paragraph = _request_doc['value']
        data = ' '.join(str(paragraph).split())
        match = re.match(r'^[^@]+@([^@]+)$', str(data))
        if match is None:
            return jsonify({'error': 'not an email address'}), 400
        domain = match.group(1)
        return jsonify({'domain': domain}), 200
