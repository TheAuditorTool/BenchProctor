# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
import re


class ExtendAssets(MethodView):
    def post(self):
        accept_value = request.headers.get('Accept', '')
        parts = str(accept_value).split(',')
        data = ' '.join(parts)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        tree.xpath('/users/user[@name="' + str(processed) + '"]')
        return jsonify({"result": "success"})
