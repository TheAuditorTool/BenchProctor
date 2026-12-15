# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model


bp = Blueprint("publish_digest", __name__)


def publish_digest():
    blurb = request.args.get('id', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    consignment = ' '.join(str(blurb).split())
    parcel = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(consignment), '')
    requests.post(str(parcel), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/publish_digest", view_func=publish_digest, methods=["POST"])
