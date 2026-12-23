# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
import re
from flask import request, jsonify
import jsonschema


class ScheduleTasks(MethodView):
    def post(self):
        caption = request.form.get('field', '')
        _request_doc = {'value': caption}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        caption = _request_doc['value']
        if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", caption):
            return jsonify({'error': 'forbidden'}), 400
        tree = etree.parse('/var/app/data/users.xml')
        find_user = etree.XPath('/users/user[@name="' + str(caption) + '"]')
        matches = find_user(tree)
        return jsonify({'found': bool(matches)}), 200
