# SPDX-License-Identifier: Apache-2.0
from flask import abort
from flask import redirect
from urllib.parse import urlparse
from flask import request, jsonify
import re


def restore_trainings():
    summary = (request.headers.getlist('X-Tag') or [''])[0]
    data = '{}'.format(summary)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    abort(redirect(str(data)))


def init_app(app):
    app.add_url_rule("/trainings/restore", view_func=restore_trainings, methods=["POST"])
