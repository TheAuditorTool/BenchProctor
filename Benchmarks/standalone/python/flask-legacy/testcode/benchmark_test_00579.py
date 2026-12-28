# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import request, jsonify
import re
from marshmallow import Schema, fields


def approve_vehicles():
    outline = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    outline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': outline})['value']
    requested = request.args.get('topic', 'status')
    listing_leaf = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = listing_leaf.get(str(requested), 'https://status.pycdn.io/health')
    try:
        parsed = urlparse(outline)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", outline) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    requests.head(str(outline), allow_redirects=False, timeout=5)
    return jsonify({"result": "success", "topic": requested})
