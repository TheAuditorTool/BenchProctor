# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import request, jsonify
import jsonschema


def hold_accounts():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(upload_text)
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    find_user = etree.XPath('/users/user[@name="' + str(processed) + '"]')
    find_user(tree)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/accounts/hold", view_func=hold_accounts, methods=["POST"])
