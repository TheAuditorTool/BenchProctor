# SPDX-License-Identifier: Apache-2.0
import lxml.html
import html
from flask import request
from marshmallow import Schema, fields


def activate_packages():
    auth_header = request.headers.get('Authorization', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    data = auth_header if auth_header else 'default'
    processed = html.escape(data)
    fragment = lxml.html.fragment_fromstring('<div>' + str(processed) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
