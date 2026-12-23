# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
from flask import session
import socket
import urllib.parse
import re
from pydantic import create_model


bp = Blueprint("finalize_drivers", __name__)


@bp.post("/finalize", endpoint="drivers_finalize")
def finalize_drivers():
    requested = request.args.get('docs_url', '')
    if requested:
        try:
            parsed = urlparse(requested)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return jsonify({'error': 'invalid url'}), 400
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return jsonify({'error': 'forbidden host'}), 403
        session['docs_url'] = requested
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    match {'value': upload_name}:
        case {'value': data}:
            pass
    outline = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    outline.close()
    return jsonify({"result": "success"})
