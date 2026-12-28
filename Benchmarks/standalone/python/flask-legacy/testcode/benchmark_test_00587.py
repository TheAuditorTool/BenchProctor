# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import socket
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("show_orders", __name__)


@bp.post("/orders/show")
def show_orders():
    requested = request.args.get('section', 'catalog')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    session['section'] = requested
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    posting = list(str(nested_value).split(','))
    slot_strip = []
    while posting:
        slot_strip.append(posting.pop(0).strip())
    data = ','.join(slot_strip)
    outline = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = outline.get(str(data), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
