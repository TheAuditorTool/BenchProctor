# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, jsonify
from types import SimpleNamespace
from app_runtime import db


bp = Blueprint("merge_profile", __name__)


@bp.route("/merge_profile", methods=["POST"])
def merge_profile():
    footnote = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    ns = SimpleNamespace(payload=footnote)
    inquiry = getattr(ns, 'payload')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    grievance = destinations.get(str(inquiry), 'https://status.pycdn.io/health')
    requests.post(str(grievance), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
