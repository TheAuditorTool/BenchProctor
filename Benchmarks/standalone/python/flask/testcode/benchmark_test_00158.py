# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
import jsonschema


def reconcile_partners():
    host_value = request.headers.get('Host', '')
    _request_doc = {'value': host_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    host_value = _request_doc['value']
    data = str(host_value).replace('\x00', '')
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    find_user = etree.XPath('/users/user[@name="' + str(processed) + '"]')
    find_user(tree)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/partners/reconcile", view_func=reconcile_partners, methods=["POST"])
