# SPDX-License-Identifier: Apache-2.0
import httpx
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("summarize_config", __name__)


@bp.route("/summarize_config", methods=["POST"])
def summarize_config():
    footnote = request.files['upload'].read().decode('utf-8', 'ignore')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    reader = make_reader(footnote)
    inquiry = reader()
    try:
        parsed = urlparse(inquiry)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", inquiry) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    grievance = inquiry
    with httpx.Client(base_url=str(grievance), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
