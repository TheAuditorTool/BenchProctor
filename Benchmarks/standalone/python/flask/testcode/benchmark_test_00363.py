# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import xml.etree.ElementTree as ET
from flask import request, jsonify
import jsonschema


class UpdateRefunds(MethodView):
    def post(self):
        upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': upload_text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        upload_text = _request_doc['value']
        data = '%s' % str(upload_text)
        tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
        node = tree.find(".//user[@name='" + str(data) + "']")
        return jsonify({'found': node is not None}), 200
