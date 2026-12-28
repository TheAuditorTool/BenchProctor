# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
import re
from flask import request, jsonify
import jsonschema


class UnlockDepartments(MethodView):
    def post(self):
        piece = (request.headers.getlist('X-Tag') or [''])[0]
        _request_doc = {'value': piece}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        piece = _request_doc['value']
        data = [piece_record for piece_record in [piece, None] if piece_record is not None][0]
        if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        session.update({'data': str(data)})
        return jsonify({"result": "success"})
