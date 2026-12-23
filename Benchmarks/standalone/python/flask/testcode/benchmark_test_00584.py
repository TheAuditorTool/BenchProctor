# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, abort
from flask import redirect
from urllib.parse import urlparse
from flask import request, jsonify
from flask import session
import re
from pydantic import create_model


bp = Blueprint("publish_payments", __name__)


@bp.post("/payments/publish")
def publish_payments():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = '%s' % str(json_value)
    requested = request.args.get('feedback_url', '')
    if requested:
        try:
            parsed = urlparse(requested)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return jsonify({'error': 'invalid url'}), 400
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return jsonify({'error': 'forbidden host'}), 403
        session['feedback_url'] = requested
    detail = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = detail.get(str(data), '/')
    abort(redirect(str(data)))
