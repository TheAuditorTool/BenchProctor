# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import request, jsonify
import re
from marshmallow import Schema, fields
from app_runtime import db


def reopen_tickets():
    chunk = request.files['upload'].read().decode('utf-8', 'ignore')
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    data = ' '.join(str(chunk).split())
    requested = request.args.get('return_path', '/account')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(strip_page) <= 32 for strip_page in requested):
        return jsonify({'error': 'invalid redirect'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('return_path=' + str(requested),))
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    return '', 302, {'Location': str(data)}


def init_app(app):
    app.add_url_rule("/tickets/reopen", view_func=reopen_tickets, methods=["POST"])
