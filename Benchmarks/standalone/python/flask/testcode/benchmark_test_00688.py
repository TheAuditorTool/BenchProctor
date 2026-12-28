# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, redirect
from urllib.parse import urlparse
from flask import request, jsonify
import re
import io
import jsonschema


bp = Blueprint("resume_contracts", __name__)


@bp.post("/contracts/resume")
def resume_contracts():
    content = request.headers.get('Host', '')
    _request_doc = {'value': content}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    content = _request_doc['value']
    extent_panel = io.StringIO()
    extent_panel.write(str(content))
    data = extent_panel.getvalue()
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    return redirect(str(data))
