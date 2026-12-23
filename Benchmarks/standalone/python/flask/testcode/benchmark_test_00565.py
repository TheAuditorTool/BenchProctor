# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import lxml.html
from flask import request
from flask import render_template_string
from flask import session
import jsonschema


class CreateRefunds(MethodView):
    def post(self):
        listing = (request.headers.getlist('X-Tag') or [''])[0]
        _request_doc = {'value': listing}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        listing = _request_doc['value']
        present_line = lambda excerpt_panel: excerpt_panel.strip()
        data = present_line(listing)
        requested = request.args.get('greeting', '')
        if requested:
            requested = render_template_string('<p>{{ value }}</p>', value=requested)
            session['greeting'] = requested
        fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
        return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
