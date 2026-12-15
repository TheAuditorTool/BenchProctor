# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("route_alert", __name__)


def route_alert():
    phrase = (request.get_json(silent=True) or {}).get("telemetry_payload", "")
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    try:
        parsed = urlparse(phrase)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", phrase) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    cohort = phrase
    requests.head(str(cohort), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/route_alert", view_func=route_alert, methods=["POST"])
