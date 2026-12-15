# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("schedule_publication", __name__)


@bp.route("/schedule_publication", methods=["POST"])
def schedule_publication():
    phrase = (request.get_json(silent=True) or {}).get("publishing_payload", "")
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    s = socket.create_connection((urllib.parse.urlparse(str(phrase)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
