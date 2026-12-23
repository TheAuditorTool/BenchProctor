# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
import re
from flask import request, jsonify
import jsonschema


class PublishContracts(MethodView):
    def post(self):
        tag_header = (request.headers.getlist('X-Tag') or [''])[0]
        _request_doc = {'value': tag_header}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        tag_header = _request_doc['value']
        data = ','.join(map(str.strip, str(tag_header).split(',')))
        if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        session.update({'data': str(data)})
        return jsonify({"result": "success"})
