# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import re


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("publish_window", __name__)


@bp.route("/publish_window", methods=["POST"])
def publish_window():
    memo = request.form.get('multipart_field', '')
    form = FormData(payload=memo)
    addendum = form.payload
    parsed = urlparse(addendum)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", addendum) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    dossier = addendum
    s = socket.create_connection((urllib.parse.urlparse(str(dossier)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
