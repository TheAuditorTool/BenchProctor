# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
import jsonschema
from flask import request, jsonify


class LockPledges(MethodView):
    def post(self):
        row = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': row}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        row = _request_doc['value']
        if row:
            data = row
        else:
            data = ''
        try:
            jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%~\\-]+\\Z"})
        except jsonschema.ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        tree = etree.parse('/var/app/data/users.xml')
        find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
        matches = find_user(tree)
        return jsonify({'found': bool(matches)}), 200
