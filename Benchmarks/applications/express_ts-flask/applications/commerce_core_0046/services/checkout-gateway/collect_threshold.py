# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import io
import jsonschema


bp = Blueprint("collect_threshold", __name__)


@bp.route("/collect_threshold", methods=["POST"])
def collect_threshold():
    transcript = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(transcript))
    voucher = buffer.getvalue()
    with httpx.Client(base_url=str(voucher), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
