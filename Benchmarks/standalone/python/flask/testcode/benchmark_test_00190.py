# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import request, jsonify
import socket
import urllib.parse
import re
from pydantic import create_model


def cancel_units():
    row = request.headers.get('Host', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    data = '%s' % (row,)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    detail_group = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    detail_group.close()
    return jsonify({"result": "success"})
