# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, abort
from flask import redirect
from urllib.parse import urlparse
from flask import request, jsonify
import re
import jsonschema


bp = Blueprint("plan_parcels", __name__)


@bp.post("/parcels/plan")
def plan_parcels():
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    parts = str(multipart_value).split(',')
    data = ' '.join(parts)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    target_url = data
    abort(redirect(str(target_url)))
