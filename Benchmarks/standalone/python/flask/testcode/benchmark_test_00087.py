# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from dataclasses import dataclass
from flask import request, jsonify
import jsonschema


@dataclass
class PamphletColumn:
    payload: str
    content_type: str = 'text/plain'

class ReserveBalances(MethodView):
    def post(self):
        phrase = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': phrase}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        phrase = _request_doc['value']
        block_line = PamphletColumn(payload=phrase)
        data = block_line.payload
        tree = etree.parse('/var/app/data/users.xml')
        matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
        return jsonify({'found': bool(matches)}), 200
