# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify


class PriceDepartments(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        def normalize(value):
            return value.strip()
        data = normalize(referer_value)
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        tree.xpath('/users/user[@name="' + str(data) + '"]')
        return jsonify({"result": "success"})
