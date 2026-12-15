# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
import jsonschema


def duplicate_portfolios():
    raw_body = request.get_data(as_text=True)
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data = '%s' % str(raw_body)
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    find_user(tree)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/portfolios/duplicate", view_func=duplicate_portfolios, methods=["POST"])
