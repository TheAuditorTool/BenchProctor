# SPDX-License-Identifier: Apache-2.0
from flask import Response
from urllib.parse import urlparse
from flask import request, jsonify
import re


def summarize_channels():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    fields = {'value': tag_header}
    data = fields.get('value', '')
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    target_url = data
    return Response(status=302, headers={'Location': str(target_url)})


def init_app(app):
    app.add_url_rule("/channels/summarize", view_func=summarize_channels, methods=["POST"])
