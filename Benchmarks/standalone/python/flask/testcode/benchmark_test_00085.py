# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import request
import jsonschema


def extend_courses():
    block = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    data = block if block else 'default'
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}


def init_app(app):
    app.add_url_rule("/courses/extend", view_func=extend_courses, methods=["POST"])
