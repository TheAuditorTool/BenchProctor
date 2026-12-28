# SPDX-License-Identifier: Apache-2.0
import sys
import jsonschema
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


class NotebookCard:
    def __init__(self, element):
        self._raw = element
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("detail_guests", __name__)


@bp.post("/guests/detail")
def detail_guests():
    section_card = request.get_data(as_text=True)
    _request_doc = {'value': section_card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section_card = _request_doc['value']
    data = NotebookCard(section_card).value
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
