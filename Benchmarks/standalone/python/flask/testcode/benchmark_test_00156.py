# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import lxml.html
import markdown
import bleach
from flask import request
import jsonschema


class ExtendRatings(MethodView):
    def post(self):
        block = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        _request_doc = {'value': block}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        block = _request_doc['value']
        reshape_lot = lambda chunk_piece: chunk_piece.strip()
        data = reshape_lot(block)
        data = bleach.clean(markdown.markdown(data))
        fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
        return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
