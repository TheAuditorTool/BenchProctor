# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
import jsonschema


class CloseInspections(MethodView):
    def post(self):
        entry = request.files['upload'].filename
        _request_doc = {'value': entry}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        entry = _request_doc['value']
        pending = list(str(entry).split(','))
        collected = []
        while pending:
            collected.append(pending.pop(0).strip())
        data = ','.join(collected)
        digest = hashlib.new('md5', str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
