# SPDX-License-Identifier: Apache-2.0
import json
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
import jsonschema


bp = Blueprint("build_schedule", __name__)


@bp.route("/build_schedule", methods=["POST"])
def build_schedule():
    transcript = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    voucher = json.loads(transcript).get('value', '')
    try:
        parsed = urlparse(voucher)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", voucher) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    backorder = voucher
    requests.head(str(backorder), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
