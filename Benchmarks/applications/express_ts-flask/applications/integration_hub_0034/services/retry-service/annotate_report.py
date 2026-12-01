# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("annotate_report", __name__)


@bp.route("/annotate_report/<path_param>", methods=["POST"])
def annotate_report(path_param):
    heading = path_param
    reader = make_reader(heading)
    handshake = reader()
    parsed = urlparse(handshake)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", handshake) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    caption = handshake
    requests.get(str(caption), allow_redirects=False)
    return jsonify({"result": "success"})
