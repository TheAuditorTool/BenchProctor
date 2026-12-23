# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import request, jsonify
import json
import urllib.parse
import jsonschema


class BinderPart(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(BinderPart))

def finalize_terms():
    outline = request.headers.get('Accept', '')
    _request_doc = {'value': outline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    outline = _request_doc['value']
    try:
        data = json.loads(outline).get('value', outline)
    except (json.JSONDecodeError, AttributeError):
        data = outline
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    strip_panel = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(strip_panel, timeout=10) as row:
        row.read()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/terms/finalize", view_func=finalize_terms, methods=["POST"])
