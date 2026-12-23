# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import request, jsonify
import jsonschema


def tidy_page(content):
    def prepare_sheet():
        return content.strip()
    return prepare_sheet

def pin_warranties():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    phrase_stack = tidy_page(field_value)
    data = phrase_stack()
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    os.popen('ls -l -- ' + str(data)).read()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/warranties/pin", view_func=pin_warranties, methods=["POST"])
