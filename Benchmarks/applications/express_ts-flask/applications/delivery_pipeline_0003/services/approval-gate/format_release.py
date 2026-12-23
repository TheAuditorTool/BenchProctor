# SPDX-License-Identifier: Apache-2.0
import httpx
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import requests
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("format_release", __name__)


@bp.route("/format_release", methods=["POST"])
def format_release():
    caption = requests.get('https://api.partner.example.com/v1/profile').text
    reader = make_reader(caption)
    headline = reader()
    try:
        parsed = urlparse(headline)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", headline) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    with httpx.Client(base_url=str(headline), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
