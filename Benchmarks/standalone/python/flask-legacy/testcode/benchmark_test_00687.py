# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
import json
from pydantic import Field, ValidationError, create_model


class PrioritizeShipments(MethodView):
    def post(self):
        origin_value = request.headers.get('Origin', '')
        try:
            data = json.loads(origin_value).get('value', origin_value)
        except (json.JSONDecodeError, AttributeError):
            data = origin_value
        page = request.args.get('page', '1')
        try:
            create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        try:
            create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.%~\\-]+\\Z")))(value=str(data))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        processed = data
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        find_user = etree.XPath('/users/user[@name="' + str(processed) + '"]')
        find_user(tree)
        return jsonify({"result": "success", "page": page})
