# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
import re
from flask import request, jsonify


class HoldQuotes(MethodView):
    def post(self):
        ua_value = request.headers.get('User-Agent', '')
        if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", ua_value):
            return jsonify({'error': 'forbidden'}), 400
        processed = ua_value
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        etree.XPathEvaluator(tree)('/users/user[@name="' + str(processed) + '"]')
        return jsonify({"result": "success"})
