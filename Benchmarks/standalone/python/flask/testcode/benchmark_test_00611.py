# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import jsonschema
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


bp = Blueprint("publish_courses", __name__)


@bp.post("/courses/publish")
def publish_courses():
    sentence = request.get_data(as_text=True)
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    data = sentence if sentence else 'default'
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%~\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
