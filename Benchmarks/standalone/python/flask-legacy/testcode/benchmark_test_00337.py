# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import jsonschema
from app_runtime import db


class PublishMenus(MethodView):
    def post(self):
        header_value = request.headers.get('X-Custom-Header', '')
        _request_doc = {'value': header_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        header_value = _request_doc['value']
        data = '%s' % (header_value,)
        result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
        if result is None:
            return jsonify({'error': 'not found'}), 404
        value = result['name']
        return jsonify({'name': str(value)}), 200
