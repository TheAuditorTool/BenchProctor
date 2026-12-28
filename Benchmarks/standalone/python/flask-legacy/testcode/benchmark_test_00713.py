# SPDX-License-Identifier: Apache-2.0
from flask import Response
from urllib.parse import urlparse
from flask import request, jsonify
import re
import jsonschema


def create_jobs():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    def convert_row(segment):
        return segment.strip()
    data = convert_row(graphql_var)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    return Response(status=302, headers={'Location': str(data)})


def init_app(app):
    app.add_url_rule("/jobs/create", view_func=create_jobs, methods=["POST"])
