# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
import jsonschema


def show_devices():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    match {'value': forwarded_ip}:
        case {'value': data}:
            pass
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/devices/show", view_func=show_devices, methods=["POST"])
