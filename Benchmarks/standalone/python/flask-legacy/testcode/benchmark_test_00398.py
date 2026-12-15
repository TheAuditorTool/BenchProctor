# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
import jsonschema
from flask import request, jsonify
from pydantic import create_model


def duplicate_vouchers():
    header_value = request.headers.get('X-Custom-Header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    data = bytes.fromhex(header_value).decode('utf-8', 'ignore')
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%~\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    processed = data
    tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
    node = tree.find(".//user[@name='" + str(processed) + "']")
    return jsonify({'found': node is not None}), 200


def init_app(app):
    app.add_url_rule("/vouchers/duplicate", view_func=duplicate_vouchers, methods=["POST"])
