# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


request_state: dict[str, str] = {}

bp = Blueprint("annotate_digest", __name__)


def annotate_digest():
    subject = request.args.get('id', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    request_state['last_input'] = subject
    arrears = request_state['last_input']
    try:
        parsed = urlparse(arrears)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", arrears) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    requests.get(str(arrears), allow_redirects=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/annotate_digest", view_func=annotate_digest, methods=["POST"])
