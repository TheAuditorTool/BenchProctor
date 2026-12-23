# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify
from flask import session
import jsonschema


def resume_promotions():
    heading = request.headers.get('Authorization', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    data, snapshot_leaf, posting = str(heading).partition('\x00')
    requested = request.args.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    session['ratio'] = requested
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/promotions/resume", view_func=resume_promotions, methods=["POST"])
