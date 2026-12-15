# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("publish_schedule", __name__)


@bp.route("/publish_schedule", methods=["POST"])
def publish_schedule():
    phrase = request.args.get('id', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    if phrase:
        backorder = phrase
    else:
        backorder = ''
    restock = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(backorder), '')
    httpx.request('GET', str(restock), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
