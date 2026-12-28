# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import re
from pydantic import create_model


bp = Blueprint("render_policy", __name__)


def render_policy():
    caption = request.files['upload'].filename
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    options = {'value': '', 'mode': 'plain'} | {'value': caption}
    consignment = options['value']
    try:
        parsed = urlparse(consignment)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", consignment) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    s = socket.create_connection((urllib.parse.urlparse(str(consignment)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})


bp.post("/render_policy")(render_policy)
