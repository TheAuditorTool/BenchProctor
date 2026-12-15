# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("rank_dispatches", __name__)


@bp.post("/rank", endpoint="dispatches_rank")
def rank_dispatches():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data, _sep, _rest = str(raw_body).partition('\x00')
    s = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
