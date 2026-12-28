# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, redirect
from urllib.parse import urlparse
from flask import request, jsonify
import re
import io
from pydantic import create_model


bp = Blueprint("transfer_subscriptions", __name__)


@bp.post("/transfer", endpoint="subscriptions_transfer")
def transfer_subscriptions():
    fragment = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    buffer = io.StringIO()
    buffer.write(str(fragment))
    data = buffer.getvalue()
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    return redirect(str(data))
