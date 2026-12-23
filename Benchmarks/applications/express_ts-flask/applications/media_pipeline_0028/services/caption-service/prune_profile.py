# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, jsonify
import requests


bp = Blueprint("prune_profile", __name__)


def prune_profile():
    citation = requests.get('https://api.partner.example.com/v1/profile').text
    rendition = ','.join(map(str.strip, str(citation).split(',')))
    httpx.request('GET', str(rendition), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/prune_profile", view_func=prune_profile, methods=["POST"])
