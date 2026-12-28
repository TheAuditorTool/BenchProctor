# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import re
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("fetch_schedule", __name__)


@bp.route("/fetch_schedule", methods=["POST"])
def fetch_schedule():
    tagline = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    reader = make_reader(tagline)
    grievance = reader()
    try:
        parsed = urlparse(grievance)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", grievance) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    requests.head(str(grievance), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
