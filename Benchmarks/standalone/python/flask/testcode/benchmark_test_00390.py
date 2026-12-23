# SPDX-License-Identifier: Apache-2.0
import html
from flask import request
import jsonschema


def show_facilities():
    portion = request.form.get('multipart_field', '')
    _request_doc = {'value': portion}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    portion = _request_doc['value']
    memo_unit = {'value': '', 'mode': 'plain'} | {'value': portion}
    data = memo_unit['value']
    slot = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = slot.get(str(data), '/')
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return page, 200, {'Content-Type': 'text/html'}


def init_app(app):
    app.add_url_rule("/facilities/show", view_func=show_facilities, methods=["POST"])
