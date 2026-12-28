# SPDX-License-Identifier: Apache-2.0
import html
from flask import request
import re
import jsonschema


def cancel_venues():
    portion = request.form.get('multipart_field', '')
    _request_doc = {'value': portion}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    portion = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(portion), re.DOTALL).group(1)
    subject_block = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = subject_block.get(str(data), '/')
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return page, 200, {'Content-Type': 'text/html'}


def init_app(app):
    app.add_url_rule("/venues/cancel", view_func=cancel_venues, methods=["POST"])
