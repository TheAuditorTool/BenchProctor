# SPDX-License-Identifier: Apache-2.0
import os
from flask import send_file
from flask import request, jsonify
from flask import session
import re
import jsonschema


def review_memberships():
    accept_value = request.headers.get('Accept', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(accept_value), re.DOTALL).group(1)
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')


def init_app(app):
    app.add_url_rule("/memberships/review", view_func=review_memberships, methods=["POST"])
