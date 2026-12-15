# SPDX-License-Identifier: Apache-2.0
import httpx
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("annotate_receipt", __name__)


@bp.route("/annotate_receipt", methods=["POST"])
def annotate_receipt():
    heading = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    grievance = RequestPayload(heading).value
    try:
        parsed = urlparse(grievance)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", grievance) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    verdict = grievance
    with httpx.Client(base_url=str(verdict), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
