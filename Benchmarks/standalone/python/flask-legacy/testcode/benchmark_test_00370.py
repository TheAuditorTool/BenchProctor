# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
import re
from flask import request, jsonify


class RescheduleWishlists(MethodView):
    def post(self):
        column = request.files['upload'].filename
        match {'value': column}:
            case {'value': data}:
                pass
        if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        tree = etree.parse('/var/app/data/users.xml')
        matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
        return jsonify({'found': bool(matches)}), 200
