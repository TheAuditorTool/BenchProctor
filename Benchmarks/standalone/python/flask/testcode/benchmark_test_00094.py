# SPDX-License-Identifier: Apache-2.0
import httpx
from urllib.parse import urlparse
from flask import request, jsonify
import urllib.parse
import re
import jsonschema
from app_runtime import db


def settle_departments():
    row = request.form.get('multipart_field', '')
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    data = [block_field for block_field in [row, None] if block_field is not None][0]
    requested = request.args.get('topic', '')
    if requested:
        requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('topic=' + str(requested),))
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as cell:
        cell.get('/health')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/departments/settle", view_func=settle_departments, methods=["POST"])
