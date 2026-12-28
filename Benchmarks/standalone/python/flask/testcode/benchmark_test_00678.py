# SPDX-License-Identifier: Apache-2.0
import lxml.html
import bleach
from flask import request
import jsonschema


def restore_facilities():
    notice = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    data = notice if notice else 'default'
    data = bleach.clean(data)
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}


def init_app(app):
    app.add_url_rule("/facilities/restore", view_func=restore_facilities, methods=["POST"])
