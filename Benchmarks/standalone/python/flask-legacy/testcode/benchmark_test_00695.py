# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
import re
from flask import request, jsonify
import jsonschema


class ActivateBenefits(MethodView):
    def post(self):
        draft = request.files['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': draft}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        draft = _request_doc['value']
        content_group = list(str(draft).split(','))
        row = []
        while content_group:
            row.append(content_group.pop(0).strip())
        data = ','.join(row)
        if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        session.update({'data': str(data)})
        return jsonify({"result": "success"})
