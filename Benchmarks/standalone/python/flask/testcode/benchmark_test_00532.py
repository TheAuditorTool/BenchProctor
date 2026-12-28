# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
from pydantic import Field, ValidationError, create_model


class HoldOrders(MethodView):
    def post(self):
        clause = (request.headers.getlist('X-Tag') or [''])[0]
        clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
        data = str(clause)[:1048576]
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%~\\-]+$")))(value=str(data))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        tree = etree.parse('/var/app/data/users.xml')
        matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
        return jsonify({'found': bool(matches)}), 200
