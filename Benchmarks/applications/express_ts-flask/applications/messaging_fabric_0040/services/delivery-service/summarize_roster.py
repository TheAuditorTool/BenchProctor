# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("summarize_roster", __name__)


@bp.route("/summarize_roster", methods=["POST"])
def summarize_roster():
    preface = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    bulletin, _sep, _rest = str(preface).partition('\x00')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    bulletin = destinations.get(str(bulletin), 'https://status.pycdn.io/health')
    requests.post(str(bulletin), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
