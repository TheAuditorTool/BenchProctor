# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import bleach
from flask import request
from flask import session


bp = Blueprint("confirm_products", __name__)


@bp.post("/confirm", endpoint="products_confirm")
def confirm_products():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    def normalize(value):
        return value.strip()
    data = normalize(json_value)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    processed = bleach.clean(data)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(processed) + '</div>')
    return resp
