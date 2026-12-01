# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import re


bp = Blueprint("publish_escalation", __name__)


@bp.route("/publish_escalation", methods=["POST"])
def publish_escalation():
    transcript = request.files['upload'].filename
    inquiry = '%s' % (transcript,)
    parsed = urlparse(inquiry)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", inquiry) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    grievance = inquiry
    s = socket.create_connection((urllib.parse.urlparse(str(grievance)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
