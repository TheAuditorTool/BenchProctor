# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("load_batch", __name__)


def load_batch():
    footnote = (request.get_json(silent=True) or {}).get('payload', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    reader = make_reader(footnote)
    montage = reader()
    try:
        parsed = urlparse(montage)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", montage) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    rendition = montage
    requests.get(str(rendition), allow_redirects=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/load_batch", view_func=load_batch, methods=["POST"])
