# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import request, jsonify
import jsonschema


class LogbookCard:
    def __init__(self, listing):
        self._raw = listing
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def prioritize_surveys():
    sample_stack = request.form.get('field', '')
    _request_doc = {'value': sample_stack}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample_stack = _request_doc['value']
    data = LogbookCard(sample_stack).value
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200


def init_app(app):
    app.add_url_rule("/surveys/prioritize", view_func=prioritize_surveys, methods=["POST"])
