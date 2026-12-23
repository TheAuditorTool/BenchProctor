# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
import jsonschema


def approve_accounts():
    page = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    data = ' '.join(str(page).split())
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1)
    return jsonify({'domain': domain}), 200


def init_app(app):
    app.add_url_rule("/accounts/approve", view_func=approve_accounts, methods=["POST"])
