# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import xml.etree.ElementTree as ET
from flask import request, jsonify
import re


class RateUnits(MethodView):
    def post(self):
        basic_user = request.authorization.username if request.authorization else ''
        data = str(basic_user).replace('\x00', '')
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
        node = tree.find(".//user[@name='" + str(processed) + "']")
        return jsonify({'found': node is not None}), 200
