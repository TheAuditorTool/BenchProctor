# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import xml.etree.ElementTree as ET
import re
from flask import request, jsonify


class ExtendQuotes(MethodView):
    def post(self):
        clause = request.cookies.get('session_token', '')
        data = str(clause)[:1048576]
        if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        tree = ET.parse('/var/app/data/users.xml')
        node = tree.find(".//user[@name='" + str(data) + "']")
        return jsonify({'found': node is not None}), 200
