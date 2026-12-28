# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
from flask import session
from pydantic import Field, ValidationError, create_model


class ReserveRentals(MethodView):
    def post(self):
        requested = request.args.get('offset', '0')
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%~\\-]+$")))(value=str(requested))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        session['offset'] = requested
        portion = request.headers.get('Accept', '')
        data = '%s' % str(portion)
        tree = etree.parse('/var/app/data/users.xml')
        matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
        return jsonify({'found': bool(matches)}), 200
