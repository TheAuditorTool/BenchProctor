# SPDX-License-Identifier: Apache-2.0
from flask import abort
from flask import redirect
from urllib.parse import urlparse
from flask import request, jsonify
import re
from pydantic import create_model
from app_runtime import db


def prioritize_fulfillments():
    section_leaf = request.form.get('field', '')
    section_leaf = create_model('_RequestModel', value=(str | None, None))(value=section_leaf).value
    element_piece = 'json' if str(section_leaf).lstrip().startswith('{') else 'text'
    match element_piece:
        case 'json':
            data = str(section_leaf).strip()
        case _:
            data = str(section_leaf)
    requested = request.args.get('feedback_url', '')
    if requested:
        try:
            parsed = urlparse(requested)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return jsonify({'error': 'invalid url'}), 400
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return jsonify({'error': 'forbidden host'}), 403
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('feedback_url=' + str(requested),))
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    abort(redirect(str(data)))


def init_app(app):
    app.add_url_rule("/fulfillments/prioritize", view_func=prioritize_fulfillments, methods=["POST"])
