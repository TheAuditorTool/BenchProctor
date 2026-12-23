# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model


bp = Blueprint("enrich_allocation", __name__)


@bp.route("/enrich_allocation", methods=["POST"])
def enrich_allocation():
    caption = request.files['upload'].read().decode('utf-8', 'ignore')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    restock = [item for item in [caption, None] if item is not None][0]
    restock = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(restock), '')
    httpx.request('GET', str(restock), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
