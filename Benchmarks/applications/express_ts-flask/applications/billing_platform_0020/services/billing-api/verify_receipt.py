# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import socket
import urllib.parse
import requests
import re


bp = Blueprint("verify_receipt", __name__)


@bp.post("/verify_receipt")
def verify_receipt():
    phrase = requests.get('https://api.partner.example.com/v1/profile').text
    match {'value': phrase}:
        case {'value': remittance}:
            pass
    try:
        parsed = urlparse(remittance)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", remittance) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    s = socket.create_connection((urllib.parse.urlparse(str(remittance)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
