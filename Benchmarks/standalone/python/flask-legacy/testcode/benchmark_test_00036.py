# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("reschedule_menus", __name__)


@bp.post("/reschedule", endpoint="menus_reschedule")
def reschedule_menus():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    try:
        parsed = urlparse(upload_text)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", upload_text) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    target_url = upload_text
    requests.get(str(target_url), allow_redirects=False)
    return jsonify({"result": "success"})
