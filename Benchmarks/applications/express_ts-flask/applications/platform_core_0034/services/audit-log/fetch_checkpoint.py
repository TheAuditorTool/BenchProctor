# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import socket
import urllib.parse
from marshmallow import Schema, fields


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("fetch_checkpoint", __name__)


@bp.route("/fetch_checkpoint/<path:path_param>", methods=["POST"])
def fetch_checkpoint(path_param):
    subtitle = path_param
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    handshake = RequestPayload(subtitle).value
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    handshake = destinations.get(str(handshake), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(handshake)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
