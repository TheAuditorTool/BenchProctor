# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
from flask import session
import re


class ConfirmEnrollments(MethodView):
    def post(self):
        fragment = request.headers.get('Referer', '')
        portion_extent = {'value': fragment}
        data = portion_extent.get('value', '')
        requested = request.args.get('sort', 'name')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        session['sort'] = requested
        tree = etree.parse('/var/app/data/users.xml')
        find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
        matches = find_user(tree)
        return jsonify({'found': bool(matches)}), 200
