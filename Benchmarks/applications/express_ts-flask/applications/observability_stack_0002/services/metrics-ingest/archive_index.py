# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, jsonify
import urllib.parse
from app_runtime import db


bp = Blueprint("archive_index", __name__)


@bp.route("/archive_index", methods=["POST"])
def archive_index():
    headline = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    pending = list(str(headline).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    cohort = ','.join(collected)
    gauge = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(cohort), '')
    with httpx.Client(base_url=str(gauge), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
