# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
import jsonschema


class ActivateChannels(MethodView):
    def post(self):
        heading = request.form.get('field', '')
        _request_doc = {'value': heading}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        heading = _request_doc['value']
        heading = 'true' if str(heading).lower() in ('true', '1', 'yes', 'on') else 'false'
        tree = etree.parse('/var/app/data/users.xml')
        find_user = etree.XPath('/users/user[@name="' + str(heading) + '"]')
        matches = find_user(tree)
        return jsonify({'found': bool(matches)}), 200
