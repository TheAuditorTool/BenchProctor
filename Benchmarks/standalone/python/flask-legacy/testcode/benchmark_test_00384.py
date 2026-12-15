# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import xml.etree.ElementTree as ET
import re
from flask import request, jsonify
from pydantic import create_model


class RateAddresses(MethodView):
    def post(self):
        forwarded_host = request.headers.get('X-Forwarded-Host', '')
        forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
        fields = {'value': forwarded_host}
        data = fields.get('value', '')
        if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
        node = tree.find(".//user[@name='" + str(processed) + "']")
        return jsonify({'found': node is not None}), 200
