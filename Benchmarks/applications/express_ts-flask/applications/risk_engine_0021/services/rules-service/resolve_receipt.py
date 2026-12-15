# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("resolve_receipt", __name__)


@bp.route("/resolve_receipt", methods=["POST"])
def resolve_receipt():
    quotation = request.form.get('field', '')
    quotation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quotation})['value']
    grievance = RequestPayload(quotation).value
    try:
        parsed = urlparse(grievance)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", grievance) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    verdict = grievance
    requests.head(str(verdict), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
