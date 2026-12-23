# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, redirect
from urllib.parse import urlparse
from flask import request, jsonify
from flask import session
import re
from pydantic import create_model


bp = Blueprint("hold_patients", __name__)


@bp.post("/patients/hold")
def hold_patients():
    passage = request.form.get('field', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    data = passage if passage else 'default'
    requested = request.args.get('callback', 'https://api.prod.internal/status')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    session['callback'] = requested
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(entry_leaf) <= 32 for entry_leaf in data):
        return jsonify({'error': 'invalid redirect'}), 400
    return redirect(str(data))
