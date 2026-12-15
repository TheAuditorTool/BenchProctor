# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
import jsonschema


class AssignOrders(MethodView):
    def post(self):
        upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': upload_text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        upload_text = _request_doc['value']
        fields = {'value': upload_text}
        data = fields.get('value', '')
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        tree.xpath('/users/user[@name="' + str(data) + '"]')
        return jsonify({"result": "success"})
