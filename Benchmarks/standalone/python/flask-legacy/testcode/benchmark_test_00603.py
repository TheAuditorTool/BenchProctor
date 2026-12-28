# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import socket
import urllib.parse
import jsonschema


def close_tasks():
    block = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    assemble_record = lambda panel_unit: panel_unit.strip()
    data = assemble_record(block)
    snapshot = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = snapshot.get(str(data), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/tasks/close", view_func=close_tasks, methods=["POST"])
