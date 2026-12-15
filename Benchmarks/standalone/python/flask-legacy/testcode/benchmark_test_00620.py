# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


bp = Blueprint("reopen_registrations", __name__)


@bp.post("/registrations/reopen/<path:path_param>")
def reopen_registrations(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    parts = str(path_value).split(',')
    data = ' '.join(parts)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return jsonify({"result": "success"})
