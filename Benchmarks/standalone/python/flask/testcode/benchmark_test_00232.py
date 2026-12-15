# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
import jsonschema
from pydantic import Field, ValidationError, create_model


def notify_carts():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    page = request.args.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    tree.xpath('/users/user[@name="' + str(upload_text) + '"]')
    return jsonify({"result": "success", "page": page})
