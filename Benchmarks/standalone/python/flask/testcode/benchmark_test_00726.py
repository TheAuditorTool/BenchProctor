# SPDX-License-Identifier: Apache-2.0
from flask import Response
from urllib.parse import urlparse
from flask import request, jsonify
import re
from pydantic import create_model


def hold_vendors():
    content = request.files['upload'].filename
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    data = ' '.join(str(content).split())
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    return Response(status=302, headers={'Location': str(data)})


def init_app(app):
    app.add_url_rule("/vendors/hold", view_func=hold_vendors, methods=["POST"])
