# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
import io
from pydantic import create_model


bp = Blueprint("list_assets", __name__)


@bp.post("/list", endpoint="assets_list")
def list_assets():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    portion = io.StringIO()
    portion.write(str(nested_value))
    data = portion.getvalue()
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    return '', 302, {'Location': str(data)}
