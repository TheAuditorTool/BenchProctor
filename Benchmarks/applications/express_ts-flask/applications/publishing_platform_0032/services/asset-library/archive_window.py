# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("archive_window", __name__)


@bp.post("/archive_window")
def archive_window():
    subject = request.cookies.get('session_token', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    subject = destinations.get(str(subject), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(subject)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
