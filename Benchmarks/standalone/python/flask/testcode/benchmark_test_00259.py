# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
import re
from flask import request, jsonify


class RestoreQuotes(MethodView):
    def post(self):
        fragment = request.authorization.username if request.authorization else ''
        notice_batch = str(fragment).split(',')
        data = ' '.join(notice_batch)
        if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        tree = etree.parse('/var/app/data/users.xml')
        matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
        return jsonify({'found': bool(matches)}), 200
