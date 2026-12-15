# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import request


def transfer_patients():
    header_value = request.headers.get('X-Custom-Header', '')
    strip_value = lambda v: v.strip()
    data = strip_value(header_value)
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}


def init_app(app):
    app.add_url_rule("/patients/transfer", view_func=transfer_patients, methods=["POST"])
