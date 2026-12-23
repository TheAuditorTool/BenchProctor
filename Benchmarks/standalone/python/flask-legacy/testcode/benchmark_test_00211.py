# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("split_vouchers", __name__)


@bp.post("/vouchers/split")
def split_vouchers():
    excerpt = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    data = str(excerpt).replace('\x00', '')
    tile_slip = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    tile_slip.close()
    return jsonify({"result": "success"})
