# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
import re
from pydantic import create_model


class ResumeReservations(MethodView):
    def post(self):
        clause = (request.get_json(silent=True) or {}).get('payload', '')
        clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
        excerpt_card = list(str(clause).split(','))
        portion = []
        while excerpt_card:
            portion.append(excerpt_card.pop(0).strip())
        data = ','.join(portion)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        tree = etree.parse('/var/app/data/users.xml')
        find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
        matches = find_user(tree)
        return jsonify({'found': bool(matches)}), 200
