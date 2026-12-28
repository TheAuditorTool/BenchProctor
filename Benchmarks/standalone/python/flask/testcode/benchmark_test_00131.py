# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify
import re
import jsonschema
from app_runtime import db


def submit_milestones():
    requested = request.args.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('direction=' + str(requested),))
    piece = request.files['upload'].filename
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    def collect_slip(page_extent):
        yield page_extent
    data = next(collect_slip(piece))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/milestones/submit", view_func=submit_milestones, methods=["POST"])
