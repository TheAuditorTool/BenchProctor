# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("close_warehouses", __name__)


@bp.post("/warehouses/close")
def close_warehouses():
    xml_value = request.get_data(as_text=True)
    parts = []
    for token in str(xml_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    return '', 302, {'Location': str(processed)}
