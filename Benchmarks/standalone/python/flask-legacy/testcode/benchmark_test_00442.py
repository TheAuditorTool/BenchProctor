# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class RateFleets(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': tag_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        tag_value = _request_doc['value']
        reader = make_reader(tag_value)
        data = reader()
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
        find_user(tree)
        return jsonify({"result": "success"})
