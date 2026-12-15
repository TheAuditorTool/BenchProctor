# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from urllib.parse import urlparse
from flask import jsonify
import re
import jsonschema


bp = Blueprint("schedule_pickups", __name__)


@bp.post("/pickups/schedule/<path:path_param>")
def schedule_pickups(path_param):
    path_value = path_param
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    def values(item):
        yield item
    data = next(values(path_value))
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    target_url = data
    return Response(status=302, headers={'Location': str(target_url)})
