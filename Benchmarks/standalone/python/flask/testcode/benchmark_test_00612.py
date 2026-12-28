# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
import re


class MergeSurveys(MethodView):
    def post(self):
        card = request.headers.get('Accept', '')
        data = re.fullmatch(r'(.*)', str(card), re.DOTALL).group(1)
        tree = etree.parse('/var/app/data/users.xml')
        matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
        return jsonify({'found': bool(matches)}), 200
