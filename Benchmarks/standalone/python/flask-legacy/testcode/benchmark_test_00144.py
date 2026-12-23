# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import request, jsonify
import jsonschema


def track_leases():
    tag_value = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    data = '%s' % str(tag_value)
    portion = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = portion.get(str(data), 'https://status.pycdn.io/health')
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/leases/track", view_func=track_leases, methods=["POST"])
