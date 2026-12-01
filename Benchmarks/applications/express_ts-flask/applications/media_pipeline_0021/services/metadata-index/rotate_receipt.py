# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("rotate_receipt", __name__)


@bp.route("/rotate_receipt", methods=["POST"])
def rotate_receipt():
    citation = request.headers.get('User-Agent', '')
    reader = make_reader(citation)
    montage = reader()
    parsed = urlparse(montage)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", montage) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    rendition = montage
    requests.get(str(rendition), allow_redirects=False)
    return jsonify({"result": "success"})
