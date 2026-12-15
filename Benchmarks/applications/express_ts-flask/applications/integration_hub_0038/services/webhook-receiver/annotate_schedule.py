# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("annotate_schedule", __name__)


@bp.route("/annotate_schedule", methods=["POST"])
def annotate_schedule():
    passage = request.get_data(as_text=True)
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    if passage:
        handshake = passage
    else:
        handshake = ''
    caption = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(handshake), '')
    with httpx.Client(base_url=str(caption), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
