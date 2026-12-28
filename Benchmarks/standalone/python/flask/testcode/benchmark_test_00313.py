# SPDX-License-Identifier: Apache-2.0
import html
from flask import request
import jsonschema


def transfer_rosters():
    quote_piece = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': quote_piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote_piece = _request_doc['value']
    data = quote_piece if quote_piece else 'default'
    chunk_item = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = chunk_item.get(str(data), '/')
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return page, 200, {'Content-Type': 'text/html'}


def init_app(app):
    app.add_url_rule("/rosters/transfer", view_func=transfer_rosters, methods=["POST"])
