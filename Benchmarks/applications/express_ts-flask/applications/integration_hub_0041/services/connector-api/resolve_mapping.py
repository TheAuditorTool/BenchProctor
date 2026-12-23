# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from marshmallow import Schema, fields


bp = Blueprint("resolve_mapping", __name__)


def resolve_mapping():
    synopsis = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    synopsis = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': synopsis})['value']
    handshake = str(synopsis).replace('\x00', '')
    with open('/var/app/data/' + str(handshake), 'r') as fh:
        content = fh.read()
    return content


bp.add_url_rule("/resolve_mapping", view_func=resolve_mapping, methods=["POST"])
