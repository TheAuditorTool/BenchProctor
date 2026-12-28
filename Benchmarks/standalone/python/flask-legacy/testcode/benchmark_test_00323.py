# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify


class ArchiveTenants(MethodView):
    def post(self):
        column = request.authorization.username if request.authorization else ''
        data = '%s' % (column,)
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        tree = etree.parse('/var/app/data/users.xml')
        matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
        return jsonify({'found': bool(matches)}), 200
