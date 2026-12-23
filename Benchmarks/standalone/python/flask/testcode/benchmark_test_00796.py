# SPDX-License-Identifier: Apache-2.0
from flask import session
import re
from flask import request, jsonify
import jsonschema
from app_runtime import db


def price_milestones(path_param):
    tile = path_param
    _request_doc = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile = _request_doc['value']
    data = '{}'.format(tile)
    requested = request.args.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('channel=' + str(requested),))
    session['data'] = str(data)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/milestones/price/<path:path_param>", view_func=price_milestones, methods=["POST"])
