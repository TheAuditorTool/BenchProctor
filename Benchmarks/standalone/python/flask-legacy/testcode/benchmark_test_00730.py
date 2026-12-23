# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import request, jsonify
import re
from marshmallow import Schema, fields


def submit_packages():
    piece = request.headers.get('X-Custom-Header', '')
    piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
    def combine_column(item_field):
        return item_field.strip()
    data = combine_column(piece)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    return '', 302, {'Location': str(data)}
